"""Evolex eSign — Document & DocumentVersion Repositories."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.document import Document, DocumentStatus, DocumentVersion
from app.repositories.base import BaseRepository


class DocumentRepository(BaseRepository[Document]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(Document, session)

    async def get_by_hash(self, file_hash: str, org_id: UUID) -> Document | None:
        stmt = select(Document).where(
            Document.file_hash == file_hash,
            Document.org_id == org_id,
            Document.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_with_versions(self, document_id: UUID) -> Document | None:
        stmt = (
            select(Document)
            .options(selectinload(Document.versions))
            .where(Document.id == document_id, Document.deleted_at.is_(None))
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def update_status(self, document_id: UUID, status: DocumentStatus) -> Document:
        return await self.update(document_id, status=status)


class DocumentVersionRepository(BaseRepository[DocumentVersion]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(DocumentVersion, session)

    async def get_latest_version(self, document_id: UUID) -> DocumentVersion | None:
        stmt = (
            select(DocumentVersion)
            .where(DocumentVersion.document_id == document_id, DocumentVersion.deleted_at.is_(None))
            .order_by(DocumentVersion.version_number.desc())
            .limit(1)
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_by_version_number(self, document_id: UUID, version: int) -> DocumentVersion | None:
        stmt = select(DocumentVersion).where(
            DocumentVersion.document_id == document_id,
            DocumentVersion.version_number == version,
            DocumentVersion.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()
