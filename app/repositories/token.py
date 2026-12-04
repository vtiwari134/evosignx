"""Evolex eSign — SecureToken Repository."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy import delete, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.security import SecureToken, TokenType
from app.repositories.base import BaseRepository
from app.utils.datetime_utils import utc_now


class SecureTokenRepository(BaseRepository[SecureToken]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(SecureToken, session)

    async def get_by_token_hash(self, token_hash: str) -> SecureToken | None:
        stmt = select(SecureToken).where(
            SecureToken.token_hash == token_hash,
            SecureToken.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def mark_used(self, token_id: UUID) -> None:
        stmt = (
            update(SecureToken)
            .where(SecureToken.id == token_id)
            .values(is_used=True, used_at=utc_now())
        )
        await self.session.execute(stmt)

    async def revoke(self, token_id: UUID) -> None:
        stmt = (
            update(SecureToken)
            .where(SecureToken.id == token_id)
            .values(is_revoked=True, revoked_at=utc_now())
        )
        await self.session.execute(stmt)

    async def get_active_by_step(self, step_id: UUID, token_type: TokenType) -> SecureToken | None:
        stmt = select(SecureToken).where(
            SecureToken.workflow_step_id == step_id,
            SecureToken.token_type == token_type,
            SecureToken.is_used == False,  # noqa: E712
            SecureToken.is_revoked == False,  # noqa: E712
            SecureToken.expires_at > utc_now(),
            SecureToken.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def cleanup_expired(self) -> int:
        stmt = delete(SecureToken).where(SecureToken.expires_at < utc_now())
        result = await self.session.execute(stmt)
        return result.rowcount or 0
