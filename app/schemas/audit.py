"""
Evolex eSign — Audit Trail Schemas.
"""

from __future__ import annotations

from datetime import date, datetime
from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.audit import AuditAction


class AuditTrailResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    org_id: UUID | None = None
    user_id: UUID | None = None
    action: AuditAction
    resource_type: str | None = None
    resource_id: UUID | None = None
    description: str | None = None
    ip_address: str | None = None
    correlation_id: str | None = None
    timestamp: datetime


class AuditQueryParams(BaseModel):
    user_id: UUID | None = None
    action: AuditAction | None = None
    resource_type: str | None = None
    start_date: date | None = None
    end_date: date | None = None


class AuditStats(BaseModel):
    total_events: int = 0
    events_by_action: dict[str, int] = {}
    events_by_resource: dict[str, int] = {}
