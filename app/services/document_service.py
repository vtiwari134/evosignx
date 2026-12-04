"""Evolex eSign — Document Service."""

from __future__ import annotations

from pathlib import Path
from uuid import UUID

from fastapi import UploadFile
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import ConflictException, FileValidationException
from app.core.logging import get_logger
from app.models.document import DocumentStatus
from app.repositories.document import DocumentRepository, DocumentVersionRepository
from app.utils.file_utils import (
    generate_storage_path,
    get_file_hash_from_bytes,
    save_upload_file,
    validate_file_size,
    validate_file_type,
)
from app.utils.pdf_utils import get_pdf_page_count, is_valid_pdf

logger = get_logger(__name__)


class DocumentService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.doc_repo = DocumentRepository(db)
        self.ver_repo = DocumentVersionRepository(db)

    async def upload_document(
        self,
        file: UploadFile,
        title: str,
        description: str | None,
        org_id: UUID,
        user_id: UUID,
    ):
        """Upload a PDF document: validate, hash, check dups, save, create record."""
        settings = get_settings()

        # Validate file type
        if not validate_file_type(file.filename or "", settings.allowed_extensions):
            raise FileValidationException(message="Only PDF files are allowed.")

        # Read content
        content = await file.read()

        # Validate size
        if not validate_file_size(len(content), settings.max_file_size_bytes):
            raise FileValidationException(
                message=f"File size exceeds the maximum of {settings.storage_max_file_size_mb}MB."
            )

        # Compute hash
        file_hash = get_file_hash_from_bytes(content)

        # Duplicate detection
        existing = await self.doc_repo.get_by_hash(file_hash, org_id)
        if existing:
            raise ConflictException(message="A document with identical content already exists.")

        # Generate a temporary UUID for the document
        import uuid as uuid_mod
        doc_id = uuid_mod.uuid4()

        # Save file
        storage_dir = generate_storage_path(org_id, doc_id)
        file_path = await save_upload_file(content, file.filename or "document.pdf", storage_dir)

        # Validate PDF
        if not is_valid_pdf(file_path):
            file_path.unlink(missing_ok=True)
            raise FileValidationException(message="The uploaded file is not a valid PDF.")

        page_count = get_pdf_page_count(file_path)

        # Create document record
        document = await self.doc_repo.create(
            id=doc_id,
            org_id=org_id,
            title=title,
            description=description,
            file_name=file.filename or "document.pdf",
            file_path=str(file_path),
            file_size=len(content),
            file_hash=file_hash,
            mime_type="application/pdf",
            page_count=page_count,
            status=DocumentStatus.DRAFT,
            uploaded_by=user_id,
        )

        # Create initial version
        await self.ver_repo.create(
            document_id=document.id,
            version_number=1,
            file_path=str(file_path),
            file_hash=file_hash,
            file_size=len(content),
            change_description="Initial upload",
            created_by=user_id,
        )

        logger.info("document_uploaded", doc_id=str(document.id), pages=page_count)
        return document

    async def get_document(self, doc_id: UUID):
        return await self.doc_repo.get_with_versions(doc_id)

    async def download_document(self, doc_id: UUID) -> Path:
        doc = await self.doc_repo.get_or_404(doc_id)
        return Path(doc.file_path)

    async def update_document(self, doc_id: UUID, data: dict):
        update_fields = {k: v for k, v in data.items() if v is not None}
        return await self.doc_repo.update(doc_id, **update_fields)

    async def delete_document(self, doc_id: UUID) -> bool:
        return await self.doc_repo.delete(doc_id)

    async def list_documents(self, org_id: UUID, page: int = 1, page_size: int = 20, filters: dict | None = None):
        combined = {"org_id": org_id}
        if filters:
            combined.update(filters)
        return await self.doc_repo.paginate(page=page, page_size=page_size, filters=combined)

    async def create_version(
        self, doc_id: UUID, file: UploadFile, description: str | None, user_id: UUID
    ):
        doc = await self.doc_repo.get_or_404(doc_id)
        content = await file.read()
        file_hash = get_file_hash_from_bytes(content)

        storage_dir = generate_storage_path(doc.org_id, doc.id)
        file_path = await save_upload_file(content, file.filename or "document.pdf", storage_dir)

        latest = await self.ver_repo.get_latest_version(doc_id)
        new_version = (latest.version_number + 1) if latest else 1

        version = await self.ver_repo.create(
            document_id=doc_id,
            version_number=new_version,
            file_path=str(file_path),
            file_hash=file_hash,
            file_size=len(content),
            change_description=description,
            created_by=user_id,
        )

        # Update document with new file info
        page_count = get_pdf_page_count(file_path) if is_valid_pdf(file_path) else doc.page_count
        await self.doc_repo.update(
            doc_id,
            file_path=str(file_path),
            file_hash=file_hash,
            file_size=len(content),
            page_count=page_count,
        )
        return version
