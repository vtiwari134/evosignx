"""
Evolex eSign — Workflow and WorkflowStep Models.

The workflow engine supports SEQUENTIAL, PARALLEL and HYBRID signing.
"""

from __future__ import annotations

import enum
import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import (
    Boolean, DateTime, Enum, ForeignKey, Integer, String, Text,
)
from sqlalchemy.dialects.postgresql import JSON, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.document import Document
    from app.models.signatory import Signatory
    from app.models.signature import SignatureField
    from app.models.user import User


class WorkflowType(str, enum.Enum):
    SEQUENTIAL = "SEQUENTIAL"
    PARALLEL = "PARALLEL"
    HYBRID = "HYBRID"


class WorkflowStatus(str, enum.Enum):
    DRAFT = "DRAFT"
    ACTIVE = "ACTIVE"
    PAUSED = "PAUSED"
    COMPLETED = "COMPLETED"
    CANCELLED = "CANCELLED"
    EXPIRED = "EXPIRED"


class StepStatus(str, enum.Enum):
    PENDING = "PENDING"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"
    SKIPPED = "SKIPPED"
    DECLINED = "DECLINED"


class ActionType(str, enum.Enum):
    SIGN = "SIGN"
    APPROVE = "APPROVE"
    REVIEW = "REVIEW"
    ACKNOWLEDGE = "ACKNOWLEDGE"

class Workflow(BaseModel):
    __tablename__ = "workflows"
    __table_args__ = {"schema": "esign"}

    org_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.organizations.id"), nullable=False, index=True
    )
    document_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.documents.id"), nullable=False, index=True
    )
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    workflow_type: Mapped[WorkflowType] = mapped_column(
        Enum(WorkflowType, name="workflow_type_enum"), nullable=False
    )
    status: Mapped[WorkflowStatus] = mapped_column(
        Enum(WorkflowStatus, name="workflow_status_enum"),
        default=WorkflowStatus.DRAFT,
        server_default="DRAFT",
        index=True,
    )
    created_by: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.users.id"), nullable=False
    )
    launched_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    cancelled_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    expires_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True, index=True)
    reminder_interval_hours: Mapped[int] = mapped_column(Integer, default=24, server_default="24")
    max_reminders: Mapped[int] = mapped_column(Integer, default=3, server_default="3")
    current_step_order: Mapped[int | None] = mapped_column(Integer, nullable=True)
    metadata_: Mapped[dict | None] = mapped_column("metadata", JSON, nullable=True)

    # -- Relationships ---------------------------------------------------------
    document: Mapped[Document] = relationship("Document", back_populates="workflows")
    creator: Mapped[User] = relationship("User", foreign_keys=[created_by])
    steps: Mapped[list[WorkflowStep]] = relationship(
        "WorkflowStep", back_populates="workflow", lazy="selectin",
        cascade="all, delete-orphan", order_by="WorkflowStep.step_order"
    )

    def __repr__(self) -> str:
        return f"<Workflow(id={self.id}, status={self.status.value})>"


class WorkflowStep(BaseModel):
    __tablename__ = "workflow_steps"
    __table_args__ = {"schema": "esign"}

    workflow_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.workflows.id", ondelete="CASCADE"), nullable=False, index=True
    )
    signatory_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.signatories.id"), nullable=False, index=True
    )
    step_order: Mapped[int] = mapped_column(Integer, nullable=False)
    step_group: Mapped[int] = mapped_column(Integer, default=0, server_default="0")
    status: Mapped[StepStatus] = mapped_column(
        Enum(StepStatus, name="step_status_enum"),
        default=StepStatus.PENDING,
        server_default="PENDING",
        index=True,
    )
    action_type: Mapped[ActionType] = mapped_column(
        Enum(ActionType, name="action_type_enum"), default=ActionType.SIGN
    )
    is_optional: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    due_date: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    declined_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    decline_reason: Mapped[str | None] = mapped_column(Text, nullable=True)
    reminder_count: Mapped[int] = mapped_column(Integer, default=0, server_default="0")
    last_reminder_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(45), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(Text, nullable=True)

    # -- Relationships ---------------------------------------------------------
    workflow: Mapped[Workflow] = relationship("Workflow", back_populates="steps")
    signatory: Mapped[Signatory] = relationship("Signatory", lazy="selectin")
    signature_fields: Mapped[list[SignatureField]] = relationship(
        "SignatureField", back_populates="workflow_step", lazy="selectin",
        cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<WorkflowStep(id={self.id}, order={self.step_order}, status={self.status.value})>"
