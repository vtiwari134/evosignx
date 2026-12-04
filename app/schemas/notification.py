"""
Evolex eSign — Notification Schemas.
"""

from __future__ import annotations

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.notification import NotificationStatus, NotificationType


class NotificationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    recipient_email: str
    recipient_name: str | None = None
    notification_type: NotificationType
    subject: str
    status: NotificationStatus
    sent_at: datetime | None = None
    error_message: str | None = None
    retry_count: int = 0
    workflow_id: UUID | None = None
    created_at: datetime


class NotificationListResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    recipient_email: str
    notification_type: NotificationType
    subject: str
    status: NotificationStatus
    sent_at: datetime | None = None
    created_at: datetime


class NotificationStats(BaseModel):
    total: int = 0
    sent: int = 0
    failed: int = 0
    pending: int = 0
