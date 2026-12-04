"""
Evolex eSign — SignatureField and CapturedSignature Models.
"""

from __future__ import annotations

import enum
import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Boolean, DateTime, Enum, Float, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.document import Document
    from app.models.signatory import Signatory
    from app.models.workflow import WorkflowStep


class SignatureFieldType(str, enum.Enum):
    SIGNATURE = "SIGNATURE"
    INITIALS = "INITIALS"
    DATE = "DATE"
    TEXT = "TEXT"
    CHECKBOX = "CHECKBOX"


class SignatureType(str, enum.Enum):
    DRAWN = "DRAWN"
    UPLOADED = "UPLOADED"
    TYPED = "TYPED"


class SignatureField(BaseModel):
    __tablename__ = "signature_fields"
    __table_args__ = {"schema": "esign"}

    workflow_step_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.workflow_steps.id", ondelete="CASCADE"), nullable=False, index=True
    )
    document_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.documents.id"), nullable=False, index=True
    )
    field_type: Mapped[SignatureFieldType] = mapped_column(
        Enum(SignatureFieldType, name="signature_field_type_enum"), nullable=False
    )
    page_number: Mapped[int] = mapped_column(Integer, nullable=False)
    x_position: Mapped[float] = mapped_column(Float, nullable=False)
    y_position: Mapped[float] = mapped_column(Float, nullable=False)
    width: Mapped[float] = mapped_column(Float, nullable=False)
    height: Mapped[float] = mapped_column(Float, nullable=False)
    is_required: Mapped[bool] = mapped_column(Boolean, default=True, server_default="true")
    label: Mapped[str | None] = mapped_column(String(255), nullable=True)
    placeholder: Mapped[str | None] = mapped_column(String(255), nullable=True)
    value: Mapped[str | None] = mapped_column(Text, nullable=True)

    # -- Relationships ---------------------------------------------------------
    workflow_step: Mapped[WorkflowStep] = relationship("WorkflowStep", back_populates="signature_fields")
    document: Mapped[Document] = relationship("Document")
    captured_signature: Mapped[CapturedSignature | None] = relationship(
        "CapturedSignature", back_populates="signature_field", uselist=False, lazy="selectin"
    )

    def __repr__(self) -> str:
        return f"<SignatureField(id={self.id}, type={self.field_type.value}, page={self.page_number})>"


class CapturedSignature(BaseModel):
    __tablename__ = "captured_signatures"
    __table_args__ = {"schema": "esign"}

    signature_field_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.signature_fields.id", ondelete="CASCADE"),
        unique=True, nullable=False, index=True,
    )
    signatory_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.signatories.id"), nullable=False, index=True
    )
    signature_type: Mapped[SignatureType] = mapped_column(
        Enum(SignatureType, name="signature_type_enum"), nullable=False
    )
    signature_data: Mapped[str] = mapped_column(Text, nullable=False)  # base64
    font_name: Mapped[str | None] = mapped_column(String(100), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(45), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(Text, nullable=True)
    captured_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False
    )

    # -- Relationships ---------------------------------------------------------
    signature_field: Mapped[SignatureField] = relationship("SignatureField", back_populates="captured_signature")
    signatory: Mapped[Signatory] = relationship("Signatory")

    def __repr__(self) -> str:
        return f"<CapturedSignature(id={self.id}, type={self.signature_type.value})>"
