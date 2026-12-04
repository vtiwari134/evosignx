"""Evolex eSign — Role & Permission Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.role import RoleCreate, RolePermissionAssign, RoleUpdate
from app.services.role_service import RoleService

router = APIRouter()


@router.post("")
async def create_role(body: RoleCreate, current_user: User = Depends(get_current_active_user),
                      db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    role = await service.create_role(body.model_dump(), current_user.org_id)
    return success_response(data={"id": str(role.id)}, message="Role created.")


@router.get("")
async def list_roles(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
                     current_user: User = Depends(get_current_active_user),
                     db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    items, total = await service.list_roles(current_user.org_id, page, page_size)
    return paginated_response(
        items=[{"id": str(r.id), "name": r.name, "code": r.code, "is_system": r.is_system} for r in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/{role_id}")
async def get_role(role_id: UUID, current_user: User = Depends(get_current_active_user),
                   db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    role = await service.get_role(role_id)
    return success_response(data=role)


@router.put("/{role_id}")
async def update_role(role_id: UUID, body: RoleUpdate, current_user: User = Depends(get_current_active_user),
                      db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    role = await service.update_role(role_id, body.model_dump(exclude_unset=True))
    return success_response(data={"id": str(role.id)}, message="Role updated.")


@router.delete("/{role_id}")
async def delete_role(role_id: UUID, current_user: User = Depends(get_current_active_user),
                      db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    await service.delete_role(role_id)
    return success_response(message="Role deleted.")


@router.put("/{role_id}/permissions")
async def assign_permissions(role_id: UUID, body: RolePermissionAssign,
                              current_user: User = Depends(get_current_active_user),
                              db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    await service.assign_permissions(role_id, body.permission_ids)
    return success_response(message="Permissions assigned.")


@router.get("/permissions/all")
async def list_permissions(module: str | None = None, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = RoleService(db)
    perms = await service.list_permissions(module)
    return success_response(data=[{"id": str(p.id), "name": p.name, "code": p.code,
                                   "module": p.module} for p in perms])
