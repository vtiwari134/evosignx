"""Evolex eSign — Audit Trail Routes."""

from __future__ import annotations

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.audit import AuditQueryParams
from app.services.services import AuditService

router = APIRouter()


@router.get("")
async def query_audit_trail(
    page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
    params: AuditQueryParams = Depends(),
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = AuditService(db)
    items, total = await service.query(
        {**params.model_dump(), "page": page, "page_size": page_size},
        org_id=current_user.org_id,
    )
    return paginated_response(
        items=[{"id": str(a.id), "action": a.action.value, "resource_type": a.resource_type,
                "description": a.description, "timestamp": str(a.timestamp)} for a in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/stats")
async def audit_stats(current_user: User = Depends(get_current_active_user),
                      db: AsyncSession = Depends(get_db)):
    service = AuditService(db)
    stats = await service.get_stats(org_id=current_user.org_id)
    return success_response(data=stats)
