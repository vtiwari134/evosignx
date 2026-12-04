"""Evolex eSign — Organization Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_superuser
from app.models.user import User
from app.schemas.organization import OrganizationCreate, OrganizationUpdate
from app.services.organization_service import OrganizationService

router = APIRouter()


@router.post("")
async def create_organization(
    body: OrganizationCreate,
    current_user: User = Depends(get_current_superuser),
    db: AsyncSession = Depends(get_db),
):
    service = OrganizationService(db)
    org = await service.create_organization(body.model_dump())
    return success_response(data={"id": str(org.id), "code": org.code, "name": org.name},
                           message="Organization created.")


@router.get("")
async def list_organizations(
    page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
    current_user: User = Depends(get_current_superuser),
    db: AsyncSession = Depends(get_db),
):
    service = OrganizationService(db)
    items, total = await service.list_organizations(page, page_size)
    return paginated_response(
        items=[{"id": str(o.id), "name": o.name, "code": o.code, "status": o.status, "is_active": o.is_active} for o in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/{org_id}")
async def get_organization(org_id: UUID, current_user: User = Depends(get_current_superuser),
                            db: AsyncSession = Depends(get_db)):
    service = OrganizationService(db)
    org = await service.get_organization(org_id)
    return success_response(data=org.to_dict())


@router.put("/{org_id}")
async def update_organization(org_id: UUID, body: OrganizationUpdate,
                               current_user: User = Depends(get_current_superuser),
                               db: AsyncSession = Depends(get_db)):
    service = OrganizationService(db)
    org = await service.update_organization(org_id, body.model_dump(exclude_unset=True))
    return success_response(data={"id": str(org.id)}, message="Organization updated.")


@router.delete("/{org_id}")
async def delete_organization(org_id: UUID, current_user: User = Depends(get_current_superuser),
                               db: AsyncSession = Depends(get_db)):
    service = OrganizationService(db)
    await service.delete_organization(org_id)
    return success_response(message="Organization deleted.")
