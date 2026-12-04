"""Evolex eSign — Organization Service."""

from __future__ import annotations

import re
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import ConflictException
from app.core.logging import get_logger
from app.repositories.organization import OrganizationRepository

logger = get_logger(__name__)


class OrganizationService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.org_repo = OrganizationRepository(db)

    async def create_organization(self, data: dict) -> dict:
        """Create a new organization."""
        code = data.get("code") or self._generate_slug(data["name"])

        existing = await self.org_repo.get_by_code(code)
        if existing:
            raise ConflictException(message=f"Organization code '{code}' already exists.")

        org = await self.org_repo.create(
            name=data["name"],
            code=code,
            contact_email=data.get("contact_email"),
            contact_phone=data.get("contact_phone"),
            address=data.get("address"),
            subscription_plan=data.get("subscription_plan", "free"),
            max_users=data.get("max_users", 50),
            max_documents_per_month=data.get("max_documents_per_month", 500),
        )

        logger.info("organization_created", org_id=str(org.id), code=code)
        return org

    async def update_organization(self, org_id: UUID, data: dict):
        update_fields = {k: v for k, v in data.items() if v is not None}
        return await self.org_repo.update(org_id, **update_fields)

    async def delete_organization(self, org_id: UUID) -> bool:
        return await self.org_repo.delete(org_id)

    async def get_organization(self, org_id: UUID):
        return await self.org_repo.get_or_404(org_id)

    async def list_organizations(self, page: int = 1, page_size: int = 20):
        return await self.org_repo.paginate(page=page, page_size=page_size)

    @staticmethod
    def _generate_slug(name: str) -> str:
        slug = re.sub(r"[^\w\s-]", "", name.lower())
        return re.sub(r"[\s_]+", "-", slug).strip("-")
