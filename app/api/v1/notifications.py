"""Evolex eSign — Notification Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.exceptions import NotFoundException
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.repositories.notification import NotificationRepository
from app.services.services import NotificationService

router = APIRouter()


@router.get("")
async def list_notifications(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
                              current_user: User = Depends(get_current_active_user),
                              db: AsyncSession = Depends(get_db)):
    repo = NotificationRepository(db)
    items, total = await repo.paginate(page=page, page_size=page_size, filters={"org_id": current_user.org_id})
    return paginated_response(
        items=[{"id": str(n.id), "recipient_email": n.recipient_email,
                "notification_type": n.notification_type.value, "status": n.status.value,
                "sent_at": str(n.sent_at) if n.sent_at else None} for n in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/stats")
async def notification_stats(current_user: User = Depends(get_current_active_user),
                              db: AsyncSession = Depends(get_db)):
    service = NotificationService(db)
    stats = await service.get_stats(current_user.org_id)
    return success_response(data=stats)


@router.get("/{notification_id}")
async def get_notification(notification_id: UUID, current_user: User = Depends(get_current_active_user),
                            db: AsyncSession = Depends(get_db)):
    repo = NotificationRepository(db)
    notif = await repo.get_or_404(notification_id)
    # Do not expose another organisation's notification simply because its
    # UUID is known.
    if notif.org_id != current_user.org_id:
        raise NotFoundException(message="Notification not found.")
    return success_response(data=notif.to_dict())
