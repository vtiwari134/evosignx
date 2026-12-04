"""
Evolex eSign — Document and DocumentVersion Models.
"""

from __future__ import annotations

import enum
import uuid
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger, Enum, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSON, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.workflow import Workflow


class DocumentStatus(str, enum.Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    COMPLETED = "completed"
    ARCHIVED = "archived"


class Document(BaseModel):
    __tablename__ = "documents"
    __table_args__ = {"schema": "esign"}

    org_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.organizations.id"), nullable=False, index=True
    )
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    file_name: Mapped[str] = mapped_column(String(500), nullable=False)
    file_path: Mapped[str] = mapped_column(Text, nullable=False)
    file_size: Mapped[int] = mapped_column(BigInteger, nullable=False)
    file_hash: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    mime_type: Mapped[str] = mapped_column(String(100), default="application/pdf")
    page_count: Mapped[int] = mapped_column(Integer, default=0)
    status: Mapped[DocumentStatus] = mapped_column(
    Enum(
        DocumentStatus,
        name="document_status_enum",
        schema="esign",
        values_callable=lambda x: [e.value for e in x],
    ),
    default=DocumentStatus.DRAFT,
    server_default="draft",
    index=True,
    )
    uploaded_by: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.users.id"), nullable=False
    )
   

    # -- Relationships ---------------------------------------------------------
    # uploader: Mapped[User] = relationship("User", foreign_keys=[uploaded_by])
    versions: Mapped[list[DocumentVersion]] = relationship(
         "DocumentVersion", back_populates="document", lazy="selectin",
         order_by="DocumentVersion.version_number.desc()"
     )
    workflows: Mapped[list[Workflow]] = relationship("Workflow", back_populates="document", lazy="noload")

    def __repr__(self) -> str:
        return f"<Document(id={self.id}, title={self.title!r})>"


class DocumentVersion(BaseModel):
    __tablename__ = "document_versions"
    __table_args__ = {"schema": "esign"}

    document_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.documents.id", ondelete="CASCADE"), nullable=False, index=True
    )
    version_number: Mapped[int] = mapped_column(Integer, nullable=False)
    file_path: Mapped[str] = mapped_column(Text, nullable=False)
    file_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    file_size: Mapped[int] = mapped_column(BigInteger, nullable=False)
    change_description: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_by: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.users.id"), nullable=False
    )

    # -- Relationships ---------------------------------------------------------
    document: Mapped[Document] = relationship("Document", back_populates="versions")
    creator: Mapped[User] = relationship("User", foreign_keys=[created_by])

    def __repr__(self) -> str:
        return f"<DocumentVersion(doc={self.document_id}, v={self.version_number})>"
