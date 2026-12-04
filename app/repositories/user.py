"""Evolex eSign — User Repository."""

from __future__ import annotations

from datetime import datetime
from uuid import UUID

from sqlalchemy import or_, select, update
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.user import User, UserRole
from app.repositories.base import BaseRepository


class UserRepository(BaseRepository[User]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(User, session)

    async def get_by_email(self, email: str) -> User | None:
        stmt = select(User).where(
            User.email == email, User.deleted_at.is_(None)
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_with_roles(self, user_id: UUID) -> User | None:
        stmt = (
            select(User)
            .options(selectinload(User.user_roles).selectinload(UserRole.role))
            .where(User.id == user_id, User.deleted_at.is_(None))
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def search(self, query: str, org_id: UUID | None = None) -> list[User]:
        pattern = f"%{query}%"
        stmt = select(User).where(
            User.deleted_at.is_(None),
            or_(
                User.email.ilike(pattern),
                User.full_name.ilike(pattern),
            ),
        )
        if org_id:
            stmt = stmt.where(User.organization_id == org_id)
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def increment_failed_logins(self, user_id: UUID) -> None:
        stmt = (
            update(User)
            .where(User.id == user_id)
            .values(failed_login_attempts=User.failed_login_attempts + 1)
        )
        await self.session.execute(stmt)

    async def reset_failed_logins(self, user_id: UUID) -> None:
        stmt = (
            update(User)
            .where(User.id == user_id)
            .values(failed_login_attempts=0, locked_until=None)
        )
        await self.session.execute(stmt)

    async def lock_user(self, user_id: UUID, until: datetime) -> None:
        stmt = update(User).where(User.id == user_id).values(locked_until=until)
        await self.session.execute(stmt)
