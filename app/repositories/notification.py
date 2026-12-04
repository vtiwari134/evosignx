"""Evolex eSign — Notification Repository."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.notification import Notification, NotificationStatus, NotificationType
from app.repositories.base import BaseRepository
from app.utils.datetime_utils import utc_now


class NotificationRepository(BaseRepository[Notification]):
    async def get_completion_for_workflow(self, workflow_id: UUID):
        result = await self.session.execute(
            select(Notification).where(
                Notification.workflow_id == workflow_id,
                Notification.notification_type == NotificationType.COMPLETED,
                Notification.deleted_at.is_(None),
            ).limit(1)
        )
        return result.scalars().first()
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(Notification, session)

    async def get_by_workflow(self, workflow_id: UUID) -> list[Notification]:
        stmt = select(Notification).where(
            Notification.workflow_id == workflow_id,
            Notification.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_sign_requests_for_steps(self, step_ids: list[UUID]) -> list[Notification]:
        """Return persisted signing invitations for the supplied workflow steps."""
        if not step_ids:
            return []
        stmt = (
            select(Notification)
            .where(
                Notification.workflow_step_id.in_(step_ids),
                Notification.notification_type == NotificationType.SIGN_REQUEST,
                Notification.deleted_at.is_(None),
            )
            .order_by(Notification.created_at)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_pending(self) -> list[Notification]:
        stmt = select(Notification).where(
            Notification.status == NotificationStatus.PENDING,
            Notification.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_failed(self, max_retries: int = 3) -> list[Notification]:
        stmt = select(Notification).where(
            Notification.status == NotificationStatus.FAILED,
            Notification.retry_count < max_retries,
            Notification.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_for_delivery(self, notification_id: UUID) -> Notification | None:
        """Lock one retryable notification before handing it to SMTP.

        PostgreSQL holds this row lock until the worker commits, preventing
        two duplicate Celery deliveries from sending the same email.  SQLite
        intentionally does not implement ``FOR UPDATE``; production uses
        PostgreSQL, while SQLite tests exercise service behaviour only.
        """
        stmt = (
            select(Notification)
            .where(
                Notification.id == notification_id,
                Notification.status.in_((NotificationStatus.PENDING, NotificationStatus.FAILED)),
                Notification.retry_count < Notification.max_retries,
                Notification.deleted_at.is_(None),
            )
            .with_for_update()
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def update_status(
        self, notification_id: UUID, status: NotificationStatus, error: str | None = None
    ) -> None:
        values: dict = {"status": status}
        if status == NotificationStatus.SENT:
            values["sent_at"] = utc_now()
        if error:
            values["error_message"] = error
            values["retry_count"] = Notification.retry_count + 1
        stmt = update(Notification).where(Notification.id == notification_id).values(**values)
        await self.session.execute(stmt)
