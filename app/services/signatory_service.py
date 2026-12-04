"""Evolex eSign — Signatory Service."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import ConflictException
from app.core.logging import get_logger
from app.repositories.signatory import SignatoryRepository

logger = get_logger(__name__)


class SignatoryService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.sig_repo = SignatoryRepository(db)

    async def create_signatory(self, data: dict, org_id: UUID, created_by: UUID):
        existing = await self.sig_repo.get_by_email(data["email"], org_id)
        if existing:
            raise ConflictException(message=f"Signatory with email '{data['email']}' already exists.")
        return await self.sig_repo.create(organization_id=org_id, created_by=created_by, **data)

    async def update_signatory(self, signatory_id: UUID, data: dict):
        update_fields = {k: v for k, v in data.items() if v is not None}
        return await self.sig_repo.update(signatory_id, **update_fields)

    async def delete_signatory(self, signatory_id: UUID) -> bool:
        return await self.sig_repo.delete(signatory_id)

    async def get_signatory(self, signatory_id: UUID):
        return await self.sig_repo.get_or_404(signatory_id)

    async def list_signatories(self, org_id: UUID, page: int = 1, page_size: int = 20, filters: dict | None = None):
        combined = {"organization_id": org_id}
        if filters:
            combined.update(filters)
        return await self.sig_repo.paginate(page=page, page_size=page_size, filters=combined)

    async def bulk_import(self, signatories_data: list[dict], org_id: UUID, created_by: UUID) -> dict:
        created_count = 0
        failed_count = 0
        errors = []
        for idx, data in enumerate(signatories_data):
            try:
                existing = await self.sig_repo.get_by_email(data["email"], org_id)
                if existing:
                    failed_count += 1
                    errors.append({"index": idx, "email": data["email"], "error": "Already exists"})
                    continue
                await self.sig_repo.create(organization_id=org_id, created_by=created_by, **data)
                created_count += 1
            except Exception as e:
                failed_count += 1
                errors.append({"index": idx, "email": data.get("email", ""), "error": str(e)})
        logger.info("signatories_bulk_imported", created=created_count, failed=failed_count)
        return {"created": created_count, "failed": failed_count, "errors": errors}
