"""Evolex eSign — User Management Service."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import ConflictException, NotFoundException
from app.core.logging import get_logger
from app.models.user import UserRole
from app.repositories.user import UserRepository
from app.security.password import hash_password, validate_password_strength
from app.core.exceptions import BadRequestException
from app.utils.datetime_utils import utc_now

logger = get_logger(__name__)


class UserService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.user_repo = UserRepository(db)

    async def create_user(self, data: dict, org_id: UUID) -> dict:
        """Create a new user in the given organization."""
        existing = await self.user_repo.get_by_email(data["email"])
        if existing:
            raise ConflictException(message=f"User with email '{data['email']}' already exists.")

        is_valid, errors = validate_password_strength(data["password"])
        if not is_valid:
            raise BadRequestException(message="; ".join(errors))

        full_name = data["full_name"]
        user = await self.user_repo.create(
            organization_id=org_id,
            email=data["email"],
            password_hash=hash_password(data["password"]),
            full_name=full_name,
            employee_code=data.get("employee_code"),
            phone=data.get("phone"),
        )

        # Assign roles if provided
        role_ids = data.get("role_ids", [])
        for rid in role_ids:
            self.db.add(UserRole(user_id=user.id, role_id=rid, assigned_at=utc_now()))
        await self.db.flush()

        logger.info("user_created", user_id=str(user.id), email=user.email)
        return user

    async def update_user(self, user_id: UUID, data: dict) -> dict:
        update_fields = {k: v for k, v in data.items() if v is not None}
        return await self.user_repo.update(user_id, **update_fields)

    async def delete_user(self, user_id: UUID) -> bool:
        return await self.user_repo.delete(user_id)

    async def activate_user(self, user_id: UUID) -> dict:
        return await self.user_repo.update(user_id, status="active")

    async def deactivate_user(self, user_id: UUID) -> dict:
        return await self.user_repo.update(user_id, status="inactive")

    async def assign_roles(self, user_id: UUID, role_ids: list[UUID]) -> None:
        """Replace user's roles with the provided role IDs."""
        user = await self.user_repo.get_or_404(user_id)
        # Remove existing roles
        for ur in list(user.user_roles):
            await self.db.delete(ur)
        # Add new roles
        for rid in role_ids:
            self.db.add(UserRole(user_id=user_id, role_id=rid, assigned_at=utc_now()))
        await self.db.flush()
        logger.info("roles_assigned", user_id=str(user_id), roles=len(role_ids))

    async def search_users(self, query: str, org_id: UUID | None = None) -> list:
        return await self.user_repo.search(query, org_id)

    async def get_user(self, user_id: UUID):
        return await self.user_repo.get_or_404(user_id)

    async def list_users(self, org_id: UUID, page: int = 1, page_size: int = 20):
        return await self.user_repo.paginate(
            page=page, page_size=page_size, filters={"organization_id": org_id}
        )
