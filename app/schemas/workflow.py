"""
Evolex eSign — Workflow Schemas.
"""

from __future__ import annotations

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.models.workflow import ActionType, StepStatus, WorkflowStatus, WorkflowType
from app.schemas.signature import SignatureFieldCreate, SignatureFieldResponse


class WorkflowStepCreate(BaseModel):
    signatory_id: UUID
    step_order: int = Field(ge=1)
    step_group: int = Field(default=0, ge=0)
    action_type: ActionType = ActionType.SIGN
    is_optional: bool = False
    due_date: datetime | None = None
    signature_fields: list[SignatureFieldCreate] = Field(default_factory=list)


class WorkflowCreate(BaseModel):
    document_id: UUID
    title: str = Field(min_length=1, max_length=500)
    description: str | None = None
    workflow_type: WorkflowType
    steps: list[WorkflowStepCreate] = Field(min_length=1)
    expires_at: datetime | None = None
    reminder_interval_hours: int = Field(default=24, ge=1, le=168)
    max_reminders: int = Field(default=3, ge=0, le=20)


class WorkflowUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=500)
    description: str | None = None
    expires_at: datetime | None = None


class WorkflowStepResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    workflow_id: UUID
    signatory_id: UUID
    step_order: int
    step_group: int
    status: StepStatus
    action_type: ActionType
    is_optional: bool
    due_date: datetime | None = None
    completed_at: datetime | None = None
    declined_at: datetime | None = None
    decline_reason: str | None = None
    reminder_count: int = 0
    signature_fields: list[SignatureFieldResponse] = Field(default_factory=list)
    created_at: datetime


class WorkflowResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    org_id: UUID
    document_id: UUID
    title: str
    description: str | None = None
    workflow_type: WorkflowType
    status: WorkflowStatus
    created_by: UUID
    launched_at: datetime | None = None
    completed_at: datetime | None = None
    cancelled_at: datetime | None = None
    expires_at: datetime | None = None
    reminder_interval_hours: int
    max_reminders: int
    current_step_order: int | None = None
    steps: list[WorkflowStepResponse] = Field(default_factory=list)
    created_at: datetime
    updated_at: datetime | None = None


class WorkflowListResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    title: str
    document_id: UUID
    workflow_type: WorkflowType
    status: WorkflowStatus
    created_at: datetime
    launched_at: datetime | None = None
    completed_at: datetime | None = None


class WorkflowLaunchResponse(BaseModel):
    id: UUID
    status: WorkflowStatus
    launched_at: datetime
    steps_activated: int


class WorkflowActionRequest(BaseModel):
    action: str = Field(pattern="^(pause|resume|cancel)$")
    reason: str | None = None
