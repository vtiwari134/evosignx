"""Evolex eSign — Signature, Signing, Notification, Audit, Dashboard Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Request
from fastapi.responses import FileResponse
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.exceptions import BadRequestException, NotFoundException, RateLimitException
from app.core.logging import get_logger
from app.core.redis import get_redis
from app.core.responses import success_response
from app.dependencies.auth import get_current_active_user
from app.models.security import OTPPurpose
from app.models.user import User
from app.models.workflow import StepStatus, WorkflowStatus
from app.repositories.signatory import SignatoryRepository
from app.repositories.workflow import WorkflowStepRepository
from app.schemas.signature import (
    SignatureCaptureRequest,
    SigningOtpRequest,
    SigningOtpValidationRequest,
)
from app.security.rate_limiter import check_rate_limit
from app.services.document_service import DocumentService
from app.services.services import (
    NotificationService,
    OTPService,
    SignatureService,
    TokenService,
)
from app.services.workflow_service import WorkflowService
from app.utils.crypto_utils import hash_token

logger = get_logger(__name__)

# =========================================================================
# Signatures Router
# =========================================================================
signatures_router = APIRouter()


@signatures_router.get("/fields/{step_id}")
async def get_signature_fields(step_id: UUID, current_user: User = Depends(get_current_active_user),
                                db: AsyncSession = Depends(get_db)):
    service = SignatureService(db)
    fields = await service.get_fields_for_step(step_id)
    return success_response(data=[f.to_dict() for f in fields])


@signatures_router.post("/capture")
async def capture_signature(body: SignatureCaptureRequest, request: Request,
                             current_user: User = Depends(get_current_active_user),
                             db: AsyncSession = Depends(get_db)):
    service = SignatureService(db)
    sig = await service.capture_signature(
        field_id=body.signature_field_id,
        signature_type=body.signature_type.value,
        signature_data=body.signature_data,
        signatory_id=current_user.id,  # For internal signing
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent"),
        font_name=body.font_name,
    )
    return success_response(data={"id": str(sig.id)}, message="Signature captured.")


router = signatures_router  # Alias for import in router.py


# =========================================================================
# Public Signing Router
# =========================================================================
signing_router = APIRouter()


async def _get_signing_context(token: str, db: AsyncSession):
    """Resolve the active step and its intended recipient for a signing token."""
    token_record = await TokenService(db).validate_signing_token(token)
    step = await WorkflowStepRepository(db).get_or_404(token_record.workflow_step_id)
    if step.status != StepStatus.IN_PROGRESS:
        raise BadRequestException(message="This signing step is not currently available.")

    signatory = await SignatoryRepository(db).get_or_404(step.signatory_id)
    if not signatory.is_active:
        raise BadRequestException(message="The intended signatory is inactive.")

    return token_record, step, signatory


async def _get_active_signing_document(step_id: UUID, db: AsyncSession):
    """Return only the document bound to an active signing step's workflow."""
    step = await WorkflowStepRepository(db).get_with_workflow_and_document(step_id)
    if not step or not step.workflow:
        raise NotFoundException(message="Signing workflow not found.")
    if step.workflow.status != WorkflowStatus.ACTIVE:
        raise BadRequestException(message="This signing workflow is not active.")

    document = step.workflow.document
    if not document or document.id != step.workflow.document_id or document.org_id != step.workflow.org_id:
        raise NotFoundException(message="Signing document not found.")
    return step, document


async def _check_public_document_rate_limit(token: str) -> None:
    """Rate-limit expensive public PDF streams without logging raw tokens."""
    try:
        await check_rate_limit(f"public_signing_document:{hash_token(token)}", max_requests=20, window=60)
    except RateLimitException:
        raise
    except Exception:
        # Match the project's public-rate-limit availability posture: Redis
        # outages should not make a valid signing link unusable.
        logger.warning("public_document_rate_limit_unavailable")


def _otp_verified_key(token: str) -> str:
    """Return a non-reversible Redis key scoped to one signing link."""
    return f"signing_otp_verified:{hash_token(token)}"


@signing_router.get("/{token}")
async def validate_signing_link(token: str, db: AsyncSession = Depends(get_db)):
    """Validate a signing token and return document info."""
    token_record, step, signatory = await _get_signing_context(token, db)
    workflow_step, document = await _get_active_signing_document(step.id, db)
    fields = await SignatureService(db).get_fields_for_step(step.id)
    signature_service = SignatureService(db)
    field_data = []
    for field in fields:
        data = field.to_dict()
        data["signed"] = bool(await signature_service.capture_repo.get_by_field(field.id))
        field_data.append(data)
    return success_response(data={
        "token_valid": True,
        "step_id": str(token_record.workflow_step_id),
        "document_title": document.title,
        "workflow_title": workflow_step.workflow.title,
        "document_url": f"/api/v1/signing/{token}/document",
        "signatory": {
            "name": signatory.name,
            "email": signatory.email,
        },
        "signature_fields": field_data,
    })


@signing_router.get("/{token}/document")
async def download_signing_document(token: str, db: AsyncSession = Depends(get_db)):
    """Stream the single PDF authorized by a still-valid public signing link."""
    _, step, _ = await _get_signing_context(token, db)
    _, document = await _get_active_signing_document(step.id, db)
    await _check_public_document_rate_limit(token)
    file_path = await DocumentService(db).download_document(document.id)
    if not file_path.is_file():
        raise NotFoundException(message="Signing document is unavailable.")
    return FileResponse(
        str(file_path),
        media_type="application/pdf",
        filename=document.file_name,
    )


@signing_router.post("/{token}/verify-otp")
async def request_otp(
    token: str,
    body: SigningOtpRequest,
    db: AsyncSession = Depends(get_db),
):
    """Request OTP verification for signing."""
    _, _, signatory = await _get_signing_context(token, db)
    if body.email.casefold() != signatory.email.casefold():
        raise BadRequestException(message="Email does not match the signing link recipient.")

    otp_svc = OTPService(db)
    otp = await otp_svc.generate_otp(
        str(body.email),
        OTPPurpose.SIGNER_VERIFICATION,
        scope=hash_token(token),
    )
    # In production, send via notification service
    notif_svc = NotificationService(db)
    await notif_svc.send_otp_email(str(body.email), otp, org_id=signatory.organization_id)
    return success_response(message="OTP sent to your email.")


@signing_router.post("/{token}/validate-otp")
async def validate_otp(
    token: str,
    body: SigningOtpValidationRequest,
    db: AsyncSession = Depends(get_db),
):
    """Validate OTP code."""
    _, _, signatory = await _get_signing_context(token, db)
    if body.email.casefold() != signatory.email.casefold():
        raise BadRequestException(message="Email does not match the signing link recipient.")

    otp_svc = OTPService(db)
    await otp_svc.validate_otp(
        str(body.email),
        body.otp_code,
        OTPPurpose.SIGNER_VERIFICATION,
        scope=hash_token(token),
    )

    # OTP success must be linked to this specific public signing token.  A
    # valid OTP for another link must not authorise this submission.
    redis = await get_redis()
    await redis.setex(
        _otp_verified_key(token),
        300,
        "1",
    )
    return success_response(message="OTP verified successfully.")


@signing_router.post("/{token}/sign")
async def submit_signature(token: str, body: SignatureCaptureRequest, request: Request,
                            db: AsyncSession = Depends(get_db)):
    """Submit signature capture through public signing link."""
    token_record, step, signatory = await _get_signing_context(token, db)

    redis = await get_redis()
    if not await redis.get(_otp_verified_key(token)):
        raise BadRequestException(message="OTP verification is required before signing.")

    sig_svc = SignatureService(db)
    field = await sig_svc.field_repo.get_or_404(body.signature_field_id)
    if field.workflow_step_id != step.id:
        raise BadRequestException(message="The signature field does not belong to this signing link.")

    sig = await sig_svc.capture_signature(
        field_id=body.signature_field_id,
        signature_type=body.signature_type.value,
        signature_data=body.signature_data,
        signatory_id=signatory.id,
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent"),
        font_name=body.font_name,
    )

    # Check if all fields are signed, then complete step
    all_signed = await sig_svc.validate_all_signed(step.id)
    if all_signed:
        wf_svc = WorkflowService(db)
        await wf_svc.complete_step(step.id)
        await TokenService(db).mark_token_used(token_record.id)
        await redis.delete(_otp_verified_key(token))

    return success_response(
        data={"id": str(sig.id), "all_signed": all_signed},
        message="Signature submitted." + (" All fields signed — step completed." if all_signed else ""),
    )
