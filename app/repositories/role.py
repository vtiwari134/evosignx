"""Evolex eSign — Role & Permission Repositories."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any
from uuid import UUID

from sqlalchemy import delete, func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.exceptions import NotFoundException
from app.models.role import Permission, Role, RolePermission


class RoleRepository:
    """Repository for Role — Role does not inherit BaseModel so we
    provide CRUD methods directly."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create(self, **kwargs: Any) -> Role:
        """Create a new role."""
        instance = Role(**kwargs)
        self.session.add(instance)
        await self.session.flush()
        await self.session.refresh(instance)
        return instance

    async def get_by_id(self, role_id: UUID) -> Role | None:
        stmt = select(Role).where(Role.id == role_id)
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_or_404(self, role_id: UUID) -> Role:
        role = await self.get_by_id(role_id)
        if role is None:
            raise NotFoundException(message=f"Role with id '{role_id}' not found.")
        return role

    async def get_by_name(self, name: str, org_id: UUID) -> Role | None:
        stmt = select(Role).where(
            Role.name == name, Role.organization_id == org_id
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_with_permissions(self, role_id: UUID) -> Role | None:
        stmt = (
            select(Role)
            .options(selectinload(Role.role_permissions).selectinload(RolePermission.permission))
            .where(Role.id == role_id)
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_all(self, org_id: UUID | None = None) -> list[Role]:
        stmt = select(Role)
        if org_id:
            stmt = stmt.where(Role.organization_id == org_id)
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def update(self, role_id: UUID, **kwargs: Any) -> Role:
        """Update a role by ID."""
        role = await self.get_or_404(role_id)
        kwargs["updated_at"] = datetime.now(timezone.utc)
        for key, value in kwargs.items():
            if hasattr(role, key):
                setattr(role, key, value)
        await self.session.flush()
        await self.session.refresh(role)
        return role

    async def hard_delete(self, role_id: UUID) -> bool:
        """Permanently delete a role."""
        stmt = delete(Role).where(Role.id == role_id)
        result = await self.session.execute(stmt)
        return (result.rowcount or 0) > 0

    async def paginate(
        self, page: int = 1, page_size: int = 20,
        filters: dict[str, Any] | None = None,
    ) -> tuple[list[Role], int]:
        """Return a page of roles plus total count."""
        base = select(Role)
        count_stmt = select(func.count()).select_from(Role)

        if filters:
            for key, value in filters.items():
                if value is not None and hasattr(Role, key):
                    base = base.where(getattr(Role, key) == value)
                    count_stmt = count_stmt.where(getattr(Role, key) == value)

        # Count
        total = (await self.session.execute(count_stmt)).scalar() or 0

        # Page
        offset = (page - 1) * page_size
        stmt = base.order_by(Role.created_at.desc()).offset(offset).limit(page_size)
        result = await self.session.execute(stmt)
        items = list(result.scalars().all())

        return items, total

    async def assign_permissions(self, role_id: UUID, permission_ids: list[int]) -> None:
        now = datetime.now(timezone.utc)
        for pid in permission_ids:
            exists = await self.session.execute(
                select(RolePermission).where(
                    RolePermission.role_id == role_id, RolePermission.permission_id == pid
                )
            )
            if not exists.scalars().first():
                self.session.add(RolePermission(
                    role_id=role_id, permission_id=pid, granted_at=now,
                ))
        await self.session.flush()

    async def remove_permissions(self, role_id: UUID, permission_ids: list[int]) -> None:
        stmt = delete(RolePermission).where(
            RolePermission.role_id == role_id,
            RolePermission.permission_id.in_(permission_ids),
        )
        await self.session.execute(stmt)

    # Backward-compat alias
    async def get_by_code(self, code: str, org_id: UUID) -> Role | None:
        return await self.get_by_name(code, org_id)


class PermissionRepository:
    """Repository for Permission — integer PK, no soft-delete."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_by_id(self, perm_id: int) -> Permission | None:
        stmt = select(Permission).where(Permission.id == perm_id)
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_by_code(self, code: str) -> Permission | None:
        stmt = select(Permission).where(Permission.code == code)
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_by_module(self, module: str) -> list[Permission]:
        stmt = select(Permission).where(Permission.module == module)
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_all(self) -> list[Permission]:
        stmt = select(Permission)
        result = await self.session.execute(stmt)
        return list(result.scalars().all())
