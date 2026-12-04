"""Evolex eSign — Role & Permission Service."""

from __future__ import annotations

from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import BadRequestException
from app.core.logging import get_logger
from app.repositories.role import PermissionRepository, RoleRepository

logger = get_logger(__name__)


class RoleService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.role_repo = RoleRepository(db)
        self.perm_repo = PermissionRepository(db)

    async def create_role(self, data: dict, org_id: UUID):
        now = datetime.now(timezone.utc)
        return await self.role_repo.create(
            organization_id=org_id,
            name=data["name"],
            description=data.get("description"),
            is_system_role=False,
            created_at=now,
            updated_at=now,
        )

    async def update_role(self, role_id: UUID, data: dict):
        role = await self.role_repo.get_or_404(role_id)
        if role.is_system_role:
            raise BadRequestException(message="System roles cannot be modified.")
        update_fields = {k: v for k, v in data.items() if v is not None}
        return await self.role_repo.update(role_id, **update_fields)

    async def delete_role(self, role_id: UUID) -> bool:
        role = await self.role_repo.get_or_404(role_id)
        if role.is_system_role:
            raise BadRequestException(message="System roles cannot be deleted.")
        return await self.role_repo.hard_delete(role_id)

    async def get_role(self, role_id: UUID):
        return await self.role_repo.get_with_permissions(role_id)

    async def list_roles(self, org_id: UUID, page: int = 1, page_size: int = 20):
        return await self.role_repo.paginate(
            page=page, page_size=page_size,
            filters={"organization_id": org_id},
        )

    async def assign_permissions(self, role_id: UUID, permission_ids: list[int]):
        await self.role_repo.assign_permissions(role_id, permission_ids)
        logger.info("permissions_assigned", role_id=str(role_id), count=len(permission_ids))

    async def remove_permissions(self, role_id: UUID, permission_ids: list[int]):
        await self.role_repo.remove_permissions(role_id, permission_ids)

    async def list_permissions(self, module: str | None = None):
        if module:
            return await self.perm_repo.get_by_module(module)
        return await self.perm_repo.get_all()
