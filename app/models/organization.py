"""
Evolex eSign — Organization Model.

Supports schema-per-tenant multi-tenancy.
"""

from __future__ import annotations

import uuid
from typing import TYPE_CHECKING

from sqlalchemy import Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.role import Role
    from app.models.signatory import Signatory


class Organization(BaseModel):
    __tablename__ = "organizations"
    __table_args__ = {"schema": "esign"}

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    code: Mapped[str | None] = mapped_column(String(100), nullable=True)
    contact_email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    contact_phone: Mapped[str | None] = mapped_column(String(50), nullable=True)
    address: Mapped[str | None] = mapped_column(Text, nullable=True)
    logo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    timezone: Mapped[str] = mapped_column(String(50), nullable=False, server_default="UTC")
    status: Mapped[str] = mapped_column(String(20), nullable=False, server_default="active")
    subscription_plan: Mapped[str | None] = mapped_column(String(50), nullable=True)
    max_users: Mapped[int | None] = mapped_column(Integer, nullable=True)
    max_documents_per_month: Mapped[int | None] = mapped_column(Integer, nullable=True)
    data_retention_days: Mapped[int] = mapped_column(Integer, nullable=False, server_default="365")

    # -- Relationships ---------------------------------------------------------
    users: Mapped[list[User]] = relationship("User", back_populates="organization", lazy="noload")
    roles: Mapped[list[Role]] = relationship("Role", back_populates="organization", lazy="noload")
    signatories: Mapped[list[Signatory]] = relationship("Signatory", back_populates="organization", lazy="noload")

    # ---- Convenience properties for backward-compat --------------------------

    @property
    def is_active(self) -> bool:
        return self.status == "active"

    @property
    def slug(self) -> str:
        """Derived slug from code or name for backward compat."""
        return self.code or self.name.lower().replace(" ", "-")

    @property
    def schema_name(self) -> str | None:
        """No longer a DB column; return None for backward compat."""
        return None

    @property
    def max_documents(self) -> int | None:
        """Alias for backward compat."""
        return self.max_documents_per_month

    def __repr__(self) -> str:
        return f"<Organization(id={self.id}, name={self.name!r})>"
