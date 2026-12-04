"""Evolex eSign — Dashboard Routes."""

from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.services.services import DashboardService

router = APIRouter()


@router.get("/metrics")
async def get_dashboard_metrics(current_user: User = Depends(get_current_active_user),
                                 db: AsyncSession = Depends(get_db)):
    service = DashboardService(db)
    metrics = await service.get_metrics(current_user.org_id)
    return success_response(data=metrics)


@router.get("/workflows")
async def get_workflow_metrics(current_user: User = Depends(get_current_active_user),
                                db: AsyncSession = Depends(get_db)):
    service = DashboardService(db)
    metrics = await service.get_workflow_metrics(current_user.org_id)
    return success_response(data=metrics)
