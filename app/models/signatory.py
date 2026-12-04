"""
Evolex eSign — Signatory Model.
"""

from __future__ import annotations

import enum
import uuid
from typing import TYPE_CHECKING

from sqlalchemy import Boolean, Enum, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import JSON, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.organization import Organization
    from app.models.user import User


class SignatoryType(str, enum.Enum):
    INTERNAL = "INTERNAL"
    EXTERNAL = "EXTERNAL"


class Signatory(BaseModel):
    __tablename__ = "signatories"
    __table_args__ = {"schema": "esign"}

    organization_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.organizations.id"), nullable=False, index=True
    )
    email: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str | None] = mapped_column(String(20), nullable=True)
    company: Mapped[str | None] = mapped_column(String(255), nullable=True)
    signatory_type: Mapped[SignatoryType] = mapped_column(
        Enum(SignatoryType, name="signatory_type_enum"), nullable=False
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default="true")
    metadata_: Mapped[dict | None] = mapped_column("metadata", JSON, nullable=True)
    created_by: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.users.id"), nullable=True
    )

    # -- Relationships ---------------------------------------------------------
    organization: Mapped[Organization] = relationship("Organization", back_populates="signatories")
    creator: Mapped[User | None] = relationship("User", foreign_keys=[created_by])

    def __repr__(self) -> str:
        return f"<Signatory(id={self.id}, email={self.email!r}, type={self.signatory_type.value})>"
