"""Evolex eSign — Signature Repositories."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.signature import CapturedSignature, SignatureField
from app.repositories.base import BaseRepository


class SignatureFieldRepository(BaseRepository[SignatureField]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(SignatureField, session)

    async def get_by_step(self, step_id: UUID) -> list[SignatureField]:
        stmt = select(SignatureField).where(
            SignatureField.workflow_step_id == step_id,
            SignatureField.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_by_document_page(self, document_id: UUID, page: int) -> list[SignatureField]:
        stmt = select(SignatureField).where(
            SignatureField.document_id == document_id,
            SignatureField.page_number == page,
            SignatureField.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())


class CapturedSignatureRepository(BaseRepository[CapturedSignature]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(CapturedSignature, session)

    async def get_by_field(self, field_id: UUID) -> CapturedSignature | None:
        stmt = select(CapturedSignature).where(
            CapturedSignature.signature_field_id == field_id,
            CapturedSignature.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_by_signatory(self, signatory_id: UUID) -> list[CapturedSignature]:
        stmt = select(CapturedSignature).where(
            CapturedSignature.signatory_id == signatory_id,
            CapturedSignature.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())
