"""Evolex eSign — Organization Repository."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.organization import Organization
from app.repositories.base import BaseRepository


class OrganizationRepository(BaseRepository[Organization]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(Organization, session)

    async def get_by_code(self, code: str) -> Organization | None:
        """Look up an organization by its unique code."""
        stmt = select(Organization).where(
            Organization.code == code, Organization.deleted_at.is_(None)
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    # ---- Backward-compat stubs (columns removed from DB) ----

    async def get_by_slug(self, slug: str) -> Organization | None:
        """Slug column no longer exists; try matching by code instead."""
        return await self.get_by_code(slug)

    async def get_by_schema_name(self, schema_name: str) -> Organization | None:
        """Schema_name column no longer exists; returns None."""
        return None

    async def get_by_domain(self, domain: str) -> Organization | None:
        """Domain column no longer exists; returns None."""
        return None
