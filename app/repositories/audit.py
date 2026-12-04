"""Evolex eSign — Audit Trail Repository (Immutable)."""

from __future__ import annotations

from datetime import date, datetime
from typing import Any
from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import ForbiddenException
from app.models.audit import AuditAction, AuditTrail


class AuditRepository:
    """Repository for immutable audit records — delete/update are forbidden."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create_entry(self, **kwargs: Any) -> AuditTrail:
        entry = AuditTrail(**kwargs)
        self.session.add(entry)
        await self.session.flush()
        return entry

    async def get_by_id(self, id: UUID) -> AuditTrail | None:
        stmt = select(AuditTrail).where(AuditTrail.id == id)
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def query(
        self,
        user_id: UUID | None = None,
        action: AuditAction | None = None,
        resource_type: str | None = None,
        start_date: date | None = None,
        end_date: date | None = None,
        org_id: UUID | None = None,
        page: int = 1,
        page_size: int = 20,
    ) -> tuple[list[AuditTrail], int]:
        stmt = select(AuditTrail)
        count_stmt = select(func.count()).select_from(AuditTrail)

        conditions = []
        if user_id:
            conditions.append(AuditTrail.user_id == user_id)
        if action:
            conditions.append(AuditTrail.action == action)
        if resource_type:
            conditions.append(AuditTrail.resource_type == resource_type)
        if org_id:
            conditions.append(AuditTrail.org_id == org_id)
        if start_date:
            conditions.append(AuditTrail.timestamp >= datetime.combine(start_date, datetime.min.time()))
        if end_date:
            conditions.append(AuditTrail.timestamp <= datetime.combine(end_date, datetime.max.time()))

        for cond in conditions:
            stmt = stmt.where(cond)
            count_stmt = count_stmt.where(cond)

        total_result = await self.session.execute(count_stmt)
        total = total_result.scalar() or 0

        stmt = stmt.order_by(AuditTrail.timestamp.desc())
        stmt = stmt.offset((page - 1) * page_size).limit(page_size)

        result = await self.session.execute(stmt)
        items = list(result.scalars().all())
        return items, total

    async def get_stats(
        self, org_id: UUID | None = None, start_date: date | None = None, end_date: date | None = None
    ) -> dict[str, Any]:
        base = select(AuditTrail.action, func.count().label("cnt"))
        if org_id:
            base = base.where(AuditTrail.org_id == org_id)
        if start_date:
            base = base.where(AuditTrail.timestamp >= datetime.combine(start_date, datetime.min.time()))
        if end_date:
            base = base.where(AuditTrail.timestamp <= datetime.combine(end_date, datetime.max.time()))

        base = base.group_by(AuditTrail.action)
        result = await self.session.execute(base)
        by_action = {str(row.action.value): row.cnt for row in result.all()}

        resource_stmt = select(AuditTrail.resource_type, func.count().label("cnt"))
        if org_id:
            resource_stmt = resource_stmt.where(AuditTrail.org_id == org_id)
        resource_stmt = resource_stmt.where(AuditTrail.resource_type.isnot(None))
        resource_stmt = resource_stmt.group_by(AuditTrail.resource_type)
        res_result = await self.session.execute(resource_stmt)
        by_resource = {row.resource_type: row.cnt for row in res_result.all()}

        return {
            "total_events": sum(by_action.values()),
            "events_by_action": by_action,
            "events_by_resource": by_resource,
        }

    async def delete(self, *args: Any, **kwargs: Any) -> None:
        raise ForbiddenException(message="Audit records cannot be deleted.")

    async def update(self, *args: Any, **kwargs: Any) -> None:
        raise ForbiddenException(message="Audit records cannot be modified.")
