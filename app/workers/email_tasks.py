"""Evolex eSign — Email Celery Tasks."""

import asyncio

from app.core.database import get_db_context
from app.core.logging import get_logger
from app.models.notification import NotificationStatus, NotificationType
from app.repositories.notification import NotificationRepository
from app.utils.email_utils import send_email
from app.workers.celery_app import celery_app

logger = get_logger(__name__)


@celery_app.task(bind=True, max_retries=3, default_retry_delay=60)
def send_email_task(self, notification_id: str):
    """Send a single email notification."""
    delivered = asyncio.run(_send_email(notification_id))
    if delivered is False:
        raise self.retry(exc=RuntimeError("SMTP delivery failed"))


async def _send_email(notification_id: str) -> bool | None:
    from uuid import UUID
    async with get_db_context() as db:
        repo = NotificationRepository(db)
        # The transaction remains open while SMTP executes, so PostgreSQL's
        # row lock serializes duplicate task deliveries for the same email.
        notif = await repo.get_for_delivery(UUID(notification_id))
        if not notif:
            logger.info("notification_not_deliverable", notification_id=notification_id)
            return None

        body = notif.body
        if notif.notification_type == NotificationType.SIGN_REQUEST:
            encrypted_body = (notif.metadata_ or {}).get("encrypted_email_body")
            if not encrypted_body:
                await repo.update_status(
                    notif.id,
                    NotificationStatus.FAILED,
                    error="Signing invitation content is unavailable.",
                )
                logger.error("signing_invitation_content_unavailable", notification_id=notification_id)
                return False
            try:
                from app.services.services import EncryptionService

                body = EncryptionService().decrypt_field(encrypted_body)
            except Exception:
                await repo.update_status(
                    notif.id,
                    NotificationStatus.FAILED,
                    error="Signing invitation content could not be decrypted.",
                )
                logger.error("signing_invitation_content_decryption_failed", notification_id=notification_id)
                return False

        success = await send_email(notif.recipient_email, notif.subject, body)

        if success:
            await repo.update_status(notif.id, NotificationStatus.SENT)
            logger.info("email_sent", notification_id=notification_id)
            return True
        await repo.update_status(notif.id, NotificationStatus.FAILED, error="SMTP send failed")
        logger.error("email_failed", notification_id=notification_id)
        return False


@celery_app.task
def send_bulk_emails_task(notification_ids: list[str]):
    """Send multiple email notifications."""
    for nid in notification_ids:
        send_email_task.delay(nid)


@celery_app.task
def dispatch_pending_notifications_task():
    """Recover committed invitations after an API or broker interruption."""
    asyncio.run(_dispatch_retryable_notifications())


async def _dispatch_retryable_notifications() -> None:
    async with get_db_context() as db:
        repo = NotificationRepository(db)
        notifications = [*await repo.get_pending(), *await repo.get_failed()]
        for notification in notifications:
            try:
                send_email_task.delay(str(notification.id))
            except Exception:
                # The durable notification is intentionally left retryable;
                # the next beat run can enqueue it once the broker recovers.
                logger.error("notification_retry_dispatch_failed", notification_id=str(notification.id))
