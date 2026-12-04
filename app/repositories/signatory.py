"""Evolex eSign — Signatory Repository."""

from __future__ import annotations

from typing import Any
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.signatory import Signatory, SignatoryType
from app.repositories.base import BaseRepository


class SignatoryRepository(BaseRepository[Signatory]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(Signatory, session)

    async def get_by_email(self, email: str, org_id: UUID) -> Signatory | None:
        stmt = select(Signatory).where(
            Signatory.email == email,
            Signatory.organization_id == org_id,
            Signatory.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_by_type(self, signatory_type: SignatoryType, org_id: UUID) -> list[Signatory]:
        stmt = select(Signatory).where(
            Signatory.signatory_type == signatory_type,
            Signatory.organization_id == org_id,
            Signatory.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def bulk_create(self, signatories: list[dict[str, Any]]) -> list[Signatory]:
        instances = [Signatory(**data) for data in signatories]
        self.session.add_all(instances)
        await self.session.flush()
        return instances
