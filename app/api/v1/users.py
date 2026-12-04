"""Evolex eSign — User Management Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate, UserRoleAssign
from app.services.user_service import UserService

router = APIRouter()


@router.post("")
async def create_user(
    body: UserCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    user = await service.create_user(body.model_dump(), current_user.org_id)
    return success_response(data={"id": str(user.id)}, message="User created.")


@router.get("")
async def list_users(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    items, total = await service.list_users(current_user.org_id, page, page_size)
    return paginated_response(
        items=[{"id": str(u.id), "email": u.email, "first_name": u.first_name,
                "last_name": u.last_name, "is_active": u.is_active} for u in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/search")
async def search_users(
    q: str = Query(..., min_length=1),
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    users = await service.search_users(q, current_user.org_id)
    return success_response(data=[{"id": str(u.id), "email": u.email, "first_name": u.first_name,
                                   "last_name": u.last_name} for u in users])


@router.get("/{user_id}")
async def get_user(
    user_id: UUID,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    user = await service.get_user(user_id)
    return success_response(data=user.to_dict())


@router.put("/{user_id}")
async def update_user(
    user_id: UUID, body: UserUpdate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    user = await service.update_user(user_id, body.model_dump(exclude_unset=True))
    return success_response(data={"id": str(user.id)}, message="User updated.")


@router.delete("/{user_id}")
async def delete_user(
    user_id: UUID,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    await service.delete_user(user_id)
    return success_response(message="User deleted.")


@router.post("/{user_id}/activate")
async def activate_user(user_id: UUID, current_user: User = Depends(get_current_active_user),
                         db: AsyncSession = Depends(get_db)):
    service = UserService(db)
    await service.activate_user(user_id)
    return success_response(message="User activated.")


@router.post("/{user_id}/deactivate")
async def deactivate_user(user_id: UUID, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = UserService(db)
    await service.deactivate_user(user_id)
    return success_response(message="User deactivated.")


@router.put("/{user_id}/roles")
async def assign_roles(
    user_id: UUID, body: UserRoleAssign,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = UserService(db)
    await service.assign_roles(user_id, body.role_ids)
    return success_response(message="Roles assigned.")
