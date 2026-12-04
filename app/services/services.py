"""Evolex eSign — Token, OTP, Signature, PDF, Notification, Audit, Dashboard, Encryption Services."""

from __future__ import annotations

import base64
import io
from pathlib import Path
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import (
    BadRequestException,
    InvalidOTPException,
    InvalidTokenException,
    OTPExpiredException,
    OTPMaxAttemptsException,
)
from app.core.logging import get_logger
from app.core.redis import get_redis
from app.models.audit import AuditAction, AuditTrail
from app.models.notification import NotificationStatus, NotificationType
from app.models.security import OTPPurpose, TokenType
from app.repositories.audit import AuditRepository
from app.repositories.notification import NotificationRepository
from app.repositories.signature import CapturedSignatureRepository, SignatureFieldRepository
from app.repositories.token import SecureTokenRepository
from app.utils.crypto_utils import generate_otp, generate_secure_token, hash_otp, hash_token
from app.utils.datetime_utils import add_hours, is_expired, utc_now
from app.utils.email_utils import render_template

logger = get_logger(__name__)


# =========================================================================
# Token Service
# =========================================================================

class TokenService:
    def __init__(self, db: AsyncSession) -> None:
        self.token_repo = SecureTokenRepository(db)

    async def generate_signing_token(
        self, step_id: UUID, expires_hours: int = 72
    ) -> str:
        """Create a single-use, time-bound signing token. Returns the raw token."""
        raw = generate_secure_token()
        await self.token_repo.create(
            token_hash=hash_token(raw),
            token_type=TokenType.SIGNING_LINK,
            workflow_step_id=step_id,
            expires_at=add_hours(utc_now(), expires_hours),
        )
        return raw

    async def validate_signing_token(self, raw_token: str):
        """Validate a signing token and return the token record."""
        token_record = await self.token_repo.get_by_token_hash(hash_token(raw_token))
        if not token_record:
            raise InvalidTokenException(message="Invalid signing token.")
        if token_record.token_type != TokenType.SIGNING_LINK:
            raise InvalidTokenException(message="Invalid signing token.")
        if token_record.is_used:
            raise InvalidTokenException(message="Token has already been used.")
        if token_record.is_revoked:
            raise InvalidTokenException(message="Token has been revoked.")
        if is_expired(token_record.expires_at):
            raise InvalidTokenException(message="Token has expired.")
        return token_record

    async def generate_password_reset_token(self, user_id: UUID) -> str:
        raw = generate_secure_token()
        await self.token_repo.create(
            token_hash=hash_token(raw),
            token_type=TokenType.PASSWORD_RESET,
            user_id=user_id,
            expires_at=add_hours(utc_now(), 1),
        )
        return raw

    async def revoke_token(self, token_id: UUID) -> None:
        await self.token_repo.revoke(token_id)

    async def mark_token_used(self, token_id: UUID) -> None:
        """Consume a signing token after its step has been completed."""
        await self.token_repo.mark_used(token_id)

    async def cleanup_expired(self) -> int:
        return await self.token_repo.cleanup_expired()


# =========================================================================
# OTP Service
# =========================================================================

class OTPService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    async def generate_otp(
        self,
        email: str,
        purpose: OTPPurpose,
        scope: str | None = None,
    ) -> str:
        """Generate an OTP, store hash in Redis, return the plain OTP."""
        settings = get_settings()
        otp = generate_otp(settings.otp_length)
        otp_hashed = hash_otp(otp)

        redis = await get_redis()
        key = f"otp:{purpose.value}:{scope or email}"
        await redis.setex(key, settings.otp_expiry_seconds, otp_hashed)
        # Store attempts counter
        await redis.setex(f"{key}:attempts", settings.otp_expiry_seconds, "0")

        logger.info("otp_generated", email=email, purpose=purpose.value)
        return otp

    async def validate_otp(
        self,
        email: str,
        otp_code: str,
        purpose: OTPPurpose,
        scope: str | None = None,
    ) -> bool:
        """Validate an OTP code against the stored hash."""
        settings = get_settings()
        redis = await get_redis()
        key = f"otp:{purpose.value}:{scope or email}"

        # Check attempts
        attempts_str = await redis.get(f"{key}:attempts")
        attempts = int(attempts_str or "0")
        if attempts >= settings.otp_max_attempts:
            await redis.delete(key, f"{key}:attempts")
            raise OTPMaxAttemptsException()

        stored_hash = await redis.get(key)
        if not stored_hash:
            raise OTPExpiredException()

        # Increment attempts
        await redis.incr(f"{key}:attempts")

        if hash_otp(otp_code) != stored_hash:
            raise InvalidOTPException()

        # Valid — clean up
        await redis.delete(key, f"{key}:attempts")
        logger.info("otp_verified", email=email, purpose=purpose.value)
        return True


# =========================================================================
# Signature Service
# =========================================================================

class SignatureService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.field_repo = SignatureFieldRepository(db)
        self.capture_repo = CapturedSignatureRepository(db)

    async def get_fields_for_step(self, step_id: UUID):
        return await self.field_repo.get_by_step(step_id)

    async def capture_signature(
        self,
        field_id: UUID,
        signature_type: str,
        signature_data: str,
        signatory_id: UUID,
        ip_address: str | None = None,
        user_agent: str | None = None,
        font_name: str | None = None,
    ):
        existing = await self.capture_repo.get_by_field(field_id)
        if existing:
            raise BadRequestException(message="Signature already captured for this field.")

        return await self.capture_repo.create(
            signature_field_id=field_id,
            signatory_id=signatory_id,
            signature_type=signature_type,
            signature_data=signature_data,
            font_name=font_name,
            ip_address=ip_address,
            user_agent=user_agent,
            captured_at=utc_now(),
        )

    async def validate_all_signed(self, step_id: UUID) -> bool:
        fields = await self.field_repo.get_by_step(step_id)
        for field in fields:
            if field.is_required:
                capture = await self.capture_repo.get_by_field(field.id)
                if not capture:
                    return False
        return True


# =========================================================================
# PDF Service
# =========================================================================

class PDFService:
    async def place_signature_on_pdf(
        self,
        file_path: Path,
        signature_data: str,
        page_number: int,
        x: float,
        y: float,
        width: float,
        height: float,
    ) -> Path:
        """Place a signature image onto a PDF page."""
        from PIL import Image
        from pypdf import PdfReader, PdfWriter
        from reportlab.pdfgen import canvas as rl_canvas

        # Decode base64 signature
        sig_bytes = base64.b64decode(signature_data)
        sig_image = Image.open(io.BytesIO(sig_bytes))

        # Create overlay PDF with signature
        overlay_buffer = io.BytesIO()
        reader = PdfReader(str(file_path))
        page = reader.pages[page_number - 1]
        page_width = float(page.mediabox.width)
        page_height = float(page.mediabox.height)

        c = rl_canvas.Canvas(overlay_buffer, pagesize=(page_width, page_height))

        # Save signature as temp image
        sig_buffer = io.BytesIO()
        sig_image.save(sig_buffer, format="PNG")
        sig_buffer.seek(0)

        from reportlab.lib.utils import ImageReader
        img_reader = ImageReader(sig_buffer)
        c.drawImage(img_reader, x, page_height - y - height, width, height, mask="auto")
        c.save()
        overlay_buffer.seek(0)

        # Merge overlay onto original
        overlay_reader = PdfReader(overlay_buffer)
        writer = PdfWriter()

        for i, orig_page in enumerate(reader.pages):
            if i == page_number - 1:
                orig_page.merge_page(overlay_reader.pages[0])
            writer.add_page(orig_page)

        output_path = file_path.parent / f"signed_{file_path.name}"
        with open(output_path, "wb") as f:
            writer.write(f)

        return output_path

    async def flatten_pdf(self, file_path: Path) -> Path:
        """Flatten a PDF to prevent further editing."""
        from pypdf import PdfReader, PdfWriter

        reader = PdfReader(str(file_path))
        writer = PdfWriter()

        for page in reader.pages:
            writer.add_page(page)

        # Remove form fields (flatten)
        if hasattr(writer, "_root_object") and "/AcroForm" in writer._root_object:
            del writer._root_object["/AcroForm"]

        output_path = file_path.parent / f"final_{file_path.name}"
        with open(output_path, "wb") as f:
            writer.write(f)

        return output_path


# =========================================================================
# Notification Service
# =========================================================================

class NotificationService:
    def __init__(self, db: AsyncSession) -> None:
        self.notif_repo = NotificationRepository(db)

    async def queue_notification(
        self,
        org_id: UUID | None,
        recipient_email: str,
        recipient_name: str | None,
        notification_type: NotificationType,
        subject: str,
        body: str,
        workflow_id: UUID | None = None,
        workflow_step_id: UUID | None = None,
        metadata_: dict | None = None,
    ):
        """Create a notification record for async delivery by Celery."""
        return await self.notif_repo.create(
            org_id=org_id,
            recipient_email=recipient_email,
            recipient_name=recipient_name,
            notification_type=notification_type,
            subject=subject,
            body=body,
            status=NotificationStatus.PENDING,
            workflow_id=workflow_id,
            workflow_step_id=workflow_step_id,
            metadata_=metadata_,
        )

    async def send_sign_request(self, recipient_email: str, recipient_name: str, document_title: str,
                                 signing_url: str, org_id: UUID, workflow_id: UUID, step_id: UUID,
                                 expires_at: str | None = None):
        rendered_body = render_template("sign_request.html", {
            "recipient_name": recipient_name,
            "document_title": document_title,
            "signing_url": signing_url,
            "expires_at": expires_at,
        })
        # A signing URL contains an opaque raw token.  Keep it out of the
        # notification table's plaintext fields while retaining encrypted
        # delivery content for durable post-commit recovery.
        encrypted_body = EncryptionService().encrypt_field(rendered_body)
        return await self.queue_notification(
            org_id=org_id,
            recipient_email=recipient_email,
            recipient_name=recipient_name,
            notification_type=NotificationType.SIGN_REQUEST,
            subject=f"Action Required: Please sign '{document_title}'",
            body="Signing request queued for delivery.",
            workflow_id=workflow_id,
            workflow_step_id=step_id,
            metadata_={"encrypted_email_body": encrypted_body},
        )

    async def send_workflow_completed(self, recipient_email: str, recipient_name: str,
                                      document_title: str, workflow_id: UUID,
                                      org_id: UUID):
        body = render_template("completed.html", {
            "recipient_name": recipient_name,
            "document_title": document_title,
            "completed_at": utc_now().isoformat(),
        })
        return await self.queue_notification(
            org_id=org_id,
            recipient_email=recipient_email,
            recipient_name=recipient_name,
            notification_type=NotificationType.COMPLETED,
            subject=f"Completed: '{document_title}'",
            body=body,
            workflow_id=workflow_id,
        )

    async def dispatch_notifications(self, notification_ids: list[UUID]) -> list[UUID]:
        """Enqueue committed notifications without affecting workflow state."""
        if not notification_ids:
            return []

        from app.workers.email_tasks import send_email_task

        dispatched: list[UUID] = []
        for notification_id in notification_ids:
            try:
                send_email_task.delay(str(notification_id))
                dispatched.append(notification_id)
            except Exception:
                # Do not include broker exception text: connection strings can
                # contain credentials in some deployments.
                logger.error(
                    "notification_dispatch_failed",
                    notification_id=str(notification_id),
                )
                await self.notif_repo.update_status(
                    notification_id,
                    NotificationStatus.FAILED,
                    error="Email delivery could not be queued.",
                )
        return dispatched

    async def send_otp_email(self, email: str, otp_code: str, org_id: UUID | None = None):
        settings = get_settings()
        body = render_template("otp.html", {
            "recipient_name": email,
            "otp_code": otp_code,
            "expires_minutes": settings.otp_expiry_seconds // 60,
        })
        return await self.queue_notification(
            org_id=org_id,
            recipient_email=email,
            recipient_name=None,
            notification_type=NotificationType.OTP,
            subject="Your Verification Code",
            body=body,
        )

    async def get_stats(self, org_id: UUID) -> dict:
        pending = await self.notif_repo.count({"org_id": org_id, "status": NotificationStatus.PENDING})
        sent = await self.notif_repo.count({"org_id": org_id, "status": NotificationStatus.SENT})
        failed = await self.notif_repo.count({"org_id": org_id, "status": NotificationStatus.FAILED})
        bounced = await self.notif_repo.count({"org_id": org_id, "status": NotificationStatus.BOUNCED})
        total = pending + sent + failed + bounced
        return {
            "total": total,
            "pending": pending,
            "sent": sent,
            "failed": failed,
            "bounced": bounced,
        }


# =========================================================================
# Audit Service
# =========================================================================

class AuditService:
    def __init__(self, db: AsyncSession) -> None:
        self.audit_repo = AuditRepository(db)

    async def log(
        self,
        action: AuditAction,
        resource_type: str | None = None,
        resource_id: UUID | None = None,
        user_id: UUID | None = None,
        org_id: UUID | None = None,
        description: str | None = None,
        ip_address: str | None = None,
        user_agent: str | None = None,
        old_values: dict | None = None,
        new_values: dict | None = None,
        correlation_id: str | None = None,
    ) -> AuditTrail:
        return await self.audit_repo.create_entry(
            action=action,
            resource_type=resource_type,
            resource_id=resource_id,
            user_id=user_id,
            org_id=org_id,
            description=description,
            ip_address=ip_address,
            user_agent=user_agent,
            old_values=old_values,
            new_values=new_values,
            correlation_id=correlation_id,
        )

    async def query(self, params: dict, org_id: UUID | None = None):
        return await self.audit_repo.query(
            user_id=params.get("user_id"),
            action=params.get("action"),
            resource_type=params.get("resource_type"),
            start_date=params.get("start_date"),
            end_date=params.get("end_date"),
            org_id=org_id,
            page=params.get("page", 1),
            page_size=params.get("page_size", 20),
        )

    async def get_stats(self, org_id: UUID | None = None, start_date=None, end_date=None):
        return await self.audit_repo.get_stats(org_id, start_date, end_date)


# =========================================================================
# Dashboard Service
# =========================================================================

class DashboardService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    async def get_metrics(self, org_id: UUID) -> dict:
        from sqlalchemy import func, select

        from app.models.document import Document
        from app.models.workflow import StepStatus, Workflow, WorkflowStep

        # Workflow counts
        wf_stmt = select(Workflow.status, func.count()).where(
            Workflow.org_id == org_id, Workflow.deleted_at.is_(None)
        ).group_by(Workflow.status)
        result = await self.db.execute(wf_stmt)
        wf_counts = {str(row[0].value): row[1] for row in result.all()}

        total_wf = sum(wf_counts.values())
        active = wf_counts.get("ACTIVE", 0)
        completed = wf_counts.get("COMPLETED", 0)

        # Document count
        doc_stmt = select(func.count()).select_from(Document).where(
            Document.org_id == org_id, Document.deleted_at.is_(None)
        )
        doc_result = await self.db.execute(doc_stmt)
        total_docs = doc_result.scalar() or 0

        # Pending signatures
        pending_stmt = select(func.count()).select_from(WorkflowStep).where(
            WorkflowStep.status == StepStatus.IN_PROGRESS
        )
        pending_result = await self.db.execute(pending_stmt)
        pending_sigs = pending_result.scalar() or 0

        rate = (completed / total_wf * 100) if total_wf > 0 else 0.0

        return {
            "total_workflows": total_wf,
            "active_workflows": active,
            "completed_workflows": completed,
            "total_documents": total_docs,
            "pending_signatures": pending_sigs,
            "completion_rate": round(rate, 2),
        }

    async def get_workflow_metrics(self, org_id: UUID) -> dict:
        from sqlalchemy import func, select

        from app.models.workflow import Workflow

        by_status_stmt = select(Workflow.status, func.count()).where(
            Workflow.org_id == org_id, Workflow.deleted_at.is_(None)
        ).group_by(Workflow.status)
        result = await self.db.execute(by_status_stmt)
        by_status = {str(r[0].value): r[1] for r in result.all()}

        by_type_stmt = select(Workflow.workflow_type, func.count()).where(
            Workflow.org_id == org_id, Workflow.deleted_at.is_(None)
        ).group_by(Workflow.workflow_type)
        type_result = await self.db.execute(by_type_stmt)
        by_type = {str(r[0].value): r[1] for r in type_result.all()}

        return {"by_status": by_status, "by_type": by_type, "avg_completion_days": 0.0}


# =========================================================================
# Encryption Service
# =========================================================================

class EncryptionService:
    def __init__(self) -> None:
        from app.security.encryption import get_encryptor
        self._encryptor = get_encryptor()

    def encrypt_field(self, value: str) -> str:
        return self._encryptor.encrypt(value)

    def decrypt_field(self, value: str) -> str:
        return self._encryptor.decrypt(value)

    def encrypt_document_metadata(self, metadata: dict) -> dict:
        encrypted = {}
        for k, v in metadata.items():
            encrypted[k] = self._encryptor.encrypt(str(v)) if isinstance(v, str) else v
        return encrypted

    def decrypt_document_metadata(self, metadata: dict) -> dict:
        decrypted = {}
        for k, v in metadata.items():
            try:
                decrypted[k] = self._encryptor.decrypt(v) if isinstance(v, str) else v
            except Exception:
                decrypted[k] = v
        return decrypted
