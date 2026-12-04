"""
Evolex eSign — Workflow Engine Service.

Implements the full state machine for Sequential, Parallel, and Hybrid
signing workflows.

State transitions:
    DRAFT → ACTIVE (launch) → PAUSED (pause) → ACTIVE (resume)
    ACTIVE → COMPLETED (all steps done)
    ACTIVE → CANCELLED (cancel)
    ACTIVE → EXPIRED (timeout)

Step transitions:
    PENDING → IN_PROGRESS (activated) → COMPLETED (signed)
    IN_PROGRESS → DECLINED (declined)
    PENDING → SKIPPED (skip)
"""

from __future__ import annotations

from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import (
    BadRequestException,
    NotFoundException,
    WorkflowStateException,
)
from app.core.logging import get_logger
from app.models.audit import AuditAction
from app.models.security import TokenType
from app.models.signature import SignatureField
from app.models.workflow import (
    ActionType,
    StepStatus,
    Workflow,
    WorkflowStatus,
    WorkflowStep,
    WorkflowType,
)
from app.repositories.audit import AuditRepository
from app.repositories.notification import NotificationRepository
from app.repositories.workflow import WorkflowRepository, WorkflowStepRepository
from app.repositories.user import UserRepository
from app.services.services import NotificationService, TokenService
from app.utils.datetime_utils import utc_now

logger = get_logger(__name__)

# Valid state transitions
WORKFLOW_TRANSITIONS: dict[WorkflowStatus, set[WorkflowStatus]] = {
    WorkflowStatus.DRAFT: {WorkflowStatus.ACTIVE, WorkflowStatus.CANCELLED},
    WorkflowStatus.ACTIVE: {
        WorkflowStatus.PAUSED,
        WorkflowStatus.COMPLETED,
        WorkflowStatus.CANCELLED,
        WorkflowStatus.EXPIRED,
    },
    WorkflowStatus.PAUSED: {WorkflowStatus.ACTIVE, WorkflowStatus.CANCELLED},
    WorkflowStatus.COMPLETED: set(),
    WorkflowStatus.CANCELLED: set(),
    WorkflowStatus.EXPIRED: set(),
}


class WorkflowService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.wf_repo = WorkflowRepository(db)
        self.step_repo = WorkflowStepRepository(db)
        self.audit_repo = AuditRepository(db)
        self.notification_repo = NotificationRepository(db)
        self.token_service = TokenService(db)
        self.notification_service = NotificationService(db)

    # ------------------------------------------------------------------
    # CRUD
    # ------------------------------------------------------------------

    async def create_workflow(
        self, data: dict, org_id: UUID, user_id: UUID
    ) -> Workflow:
        """Create a workflow in DRAFT status with its steps and signature fields."""
        workflow = await self.wf_repo.create(
            org_id=org_id,
            document_id=data["document_id"],
            title=data["title"],
            description=data.get("description"),
            workflow_type=data["workflow_type"],
            status=WorkflowStatus.DRAFT,
            created_by=user_id,
            expires_at=data.get("expires_at"),
            reminder_interval_hours=data.get("reminder_interval_hours", 24),
            max_reminders=data.get("max_reminders", 3),
        )

        # Create steps
        for step_data in data["steps"]:
            step = await self.step_repo.create(
                workflow_id=workflow.id,
                signatory_id=step_data["signatory_id"],
                step_order=step_data["step_order"],
                step_group=step_data.get("step_group", 0),
                action_type=step_data.get("action_type", ActionType.SIGN),
                is_optional=step_data.get("is_optional", False),
                due_date=step_data.get("due_date"),
                status=StepStatus.PENDING,
            )

            # Create signature fields for each step
            for field_data in step_data.get("signature_fields", []):
                sig_field = SignatureField(
                    workflow_step_id=step.id,
                    document_id=data["document_id"],
                    field_type=field_data["field_type"],
                    page_number=field_data["page_number"],
                    x_position=field_data["x_position"],
                    y_position=field_data["y_position"],
                    width=field_data["width"],
                    height=field_data["height"],
                    is_required=field_data.get("is_required", True),
                    label=field_data.get("label"),
                    placeholder=field_data.get("placeholder"),
                )
                self.db.add(sig_field)

        await self.db.flush()

        await self.audit_repo.create_entry(
            user_id=user_id,
            org_id=org_id,
            action=AuditAction.CREATE,
            resource_type="workflow",
            resource_id=workflow.id,
            description=f"Workflow '{data['title']}' created",
        )

        logger.info("workflow_created", workflow_id=str(workflow.id), type=data["workflow_type"])
        return await self.wf_repo.get_with_steps(workflow.id)

    async def get_workflow(self, workflow_id: UUID) -> Workflow:
        workflow = await self.wf_repo.get_with_steps(workflow_id)
        if not workflow:
            raise NotFoundException(message="Workflow not found.")
        return workflow

    async def list_workflows(
        self, org_id: UUID, page: int = 1, page_size: int = 20, filters: dict | None = None
    ):
        combined = {"org_id": org_id}
        if filters:
            combined.update(filters)
        return await self.wf_repo.paginate(page=page, page_size=page_size, filters=combined)

    async def update_workflow(self, workflow_id: UUID, data: dict) -> Workflow:
        workflow = await self.wf_repo.get_or_404(workflow_id)
        if workflow.status != WorkflowStatus.DRAFT:
            raise WorkflowStateException(message="Only DRAFT workflows can be edited.")
        update_fields = {k: v for k, v in data.items() if v is not None}
        return await self.wf_repo.update(workflow_id, **update_fields)

    async def delete_workflow(self, workflow_id: UUID) -> bool:
        workflow = await self.wf_repo.get_or_404(workflow_id)
        if workflow.status != WorkflowStatus.DRAFT:
            raise WorkflowStateException(message="Only DRAFT workflows can be deleted.")
        return await self.wf_repo.delete(workflow_id)

    # ------------------------------------------------------------------
    # STATE MACHINE — Launch
    # ------------------------------------------------------------------

    async def launch_workflow(self, workflow_id: UUID, org_id: UUID | None = None) -> dict:
        """Transition DRAFT → ACTIVE and activate first step(s)."""
        workflow = await self.wf_repo.get_with_steps(workflow_id, for_update=True)
        if not workflow:
            raise NotFoundException(message="Workflow not found.")
        if org_id is not None and workflow.org_id != org_id:
            raise NotFoundException(message="Workflow not found.")

        # Launch retries are deliberately idempotent: no additional active
        # token or invitation is created for an already-active workflow.
        if workflow.status == WorkflowStatus.ACTIVE:
            notifications = await self.notification_repo.get_sign_requests_for_steps(
                [step.id for step in workflow.steps if step.status == StepStatus.IN_PROGRESS]
            )
            return {
                "id": workflow.id,
                "status": WorkflowStatus.ACTIVE,
                "launched_at": workflow.launched_at,
                "steps_activated": 0,
                "notification_ids": [notification.id for notification in notifications],
                "pending_notification_ids": [],
            }

        self._validate_transition(workflow.status, WorkflowStatus.ACTIVE)

        if not workflow.steps:
            raise BadRequestException(message="Workflow has no steps.")

        now = utc_now()
        activated_steps: list[WorkflowStep] = []

        if workflow.workflow_type == WorkflowType.SEQUENTIAL:
            activated_steps = await self._activate_sequential(workflow)
        elif workflow.workflow_type == WorkflowType.PARALLEL:
            activated_steps = await self._activate_parallel(workflow)
        elif workflow.workflow_type == WorkflowType.HYBRID:
            activated_steps = await self._activate_hybrid(workflow)

        await self.wf_repo.update(
            workflow_id,
            status=WorkflowStatus.ACTIVE,
            launched_at=now,
            current_step_order=1,
        )

        notification_ids = await self._queue_signing_invitations(workflow, activated_steps)

        await self.audit_repo.create_entry(
            user_id=workflow.created_by,
            org_id=workflow.org_id,
            action=AuditAction.WORKFLOW_LAUNCH,
            resource_type="workflow",
            resource_id=workflow.id,
            description=(f"Workflow launched ({workflow.workflow_type.value}), "
                         f"{len(activated_steps)} steps activated"),
        )

        logger.info(
            "workflow_launched",
            workflow_id=str(workflow_id),
            type=workflow.workflow_type.value,
            steps_activated=len(activated_steps),
        )

        return {
            "id": workflow.id,
            "status": WorkflowStatus.ACTIVE,
            "launched_at": now,
            "steps_activated": len(activated_steps),
            "notification_ids": notification_ids,
            # Consumed by the authenticated route after commit; never sent to
            # the caller and contains no raw token material.
            "pending_notification_ids": notification_ids,
        }

    async def _activate_sequential(self, workflow: Workflow) -> list[WorkflowStep]:
        """Activate only the first step (lowest step_order)."""
        sorted_steps = sorted(workflow.steps, key=lambda s: s.step_order)
        if sorted_steps:
            await self.step_repo.update_status(sorted_steps[0].id, StepStatus.IN_PROGRESS)
            return [sorted_steps[0]]
        return []

    async def _activate_parallel(self, workflow: Workflow) -> list[WorkflowStep]:
        """Activate all steps simultaneously."""
        activated: list[WorkflowStep] = []
        for step in workflow.steps:
            await self.step_repo.update_status(step.id, StepStatus.IN_PROGRESS)
            activated.append(step)
        return activated

    async def _activate_hybrid(self, workflow: Workflow) -> list[WorkflowStep]:
        """Activate all steps in the first step_group."""
        if not workflow.steps:
            return []
        sorted_steps = sorted(workflow.steps, key=lambda s: s.step_group)
        first_group = sorted_steps[0].step_group
        activated: list[WorkflowStep] = []
        for step in workflow.steps:
            if step.step_group == first_group:
                await self.step_repo.update_status(step.id, StepStatus.IN_PROGRESS)
                activated.append(step)
        return activated

    async def _queue_signing_invitations(
        self, workflow: Workflow, activated_steps: list[WorkflowStep]
    ) -> list[UUID]:
        """Persist one invitation for every newly activated signing step.

        TokenService hashes the opaque token before storage.  The raw value is
        held only long enough to construct the email link and is never logged
        or returned from an authenticated endpoint.
        """
        if workflow.document is None:
            raise NotFoundException(message="Workflow document not found.")

        frontend_url = get_settings().app_frontend_url.rstrip("/")
        notification_ids: list[UUID] = []
        for step in activated_steps:
            active_token = await self.token_service.token_repo.get_active_by_step(
                step.id, TokenType.SIGNING_LINK
            )
            if active_token:
                continue

            raw_token = await self.token_service.generate_signing_token(step.id)
            
            # FIX: Safely load the lazy relationship in an async context
            try:
                signatory = await step.awaitable_attrs.signatory
            except AttributeError:
                # Fallback if AsyncAttrs is not mixed into the base model
                await self.db.refresh(step, ["signatory"])
                signatory = step.signatory

            notification = await self.notification_service.send_sign_request(
                recipient_email=signatory.email,
                recipient_name=signatory.name,
                document_title=workflow.document.title,
                signing_url=f"{frontend_url}/sign/{raw_token}",
                org_id=workflow.org_id,
                workflow_id=workflow.id,
                step_id=step.id,
            )
            notification_ids.append(notification.id)
        return notification_ids

    # ------------------------------------------------------------------
    # STATE MACHINE — Pause / Resume / Cancel
    # ------------------------------------------------------------------

    async def pause_workflow(self, workflow_id: UUID) -> Workflow:
        workflow = await self.wf_repo.get_or_404(workflow_id)
        self._validate_transition(workflow.status, WorkflowStatus.PAUSED)
        return await self.wf_repo.update(workflow_id, status=WorkflowStatus.PAUSED)

    async def resume_workflow(self, workflow_id: UUID) -> Workflow:
        workflow = await self.wf_repo.get_or_404(workflow_id)
        self._validate_transition(workflow.status, WorkflowStatus.ACTIVE)
        return await self.wf_repo.update(workflow_id, status=WorkflowStatus.ACTIVE)

    async def cancel_workflow(self, workflow_id: UUID, reason: str | None = None) -> Workflow:
        workflow = await self.wf_repo.get_or_404(workflow_id)
        self._validate_transition(workflow.status, WorkflowStatus.CANCELLED)

        # Cancel all pending/in-progress steps
        steps = await self.step_repo.get_by_workflow(workflow_id)
        for step in steps:
            if step.status in (StepStatus.PENDING, StepStatus.IN_PROGRESS):
                await self.step_repo.update_status(step.id, StepStatus.SKIPPED)

        result = await self.wf_repo.update(
            workflow_id,
            status=WorkflowStatus.CANCELLED,
            cancelled_at=utc_now(),
        )

        await self.audit_repo.create_entry(
            org_id=workflow.org_id,
            user_id=workflow.created_by,
            action=AuditAction.WORKFLOW_CANCEL,
            resource_type="workflow",
            resource_id=workflow_id,
            description=f"Workflow cancelled. Reason: {reason or 'N/A'}",
        )
        return result

    # ------------------------------------------------------------------
    # STATE MACHINE — Step Completion & Advancement
    # ------------------------------------------------------------------

    async def complete_step(self, step_id: UUID) -> dict:
        """
        Mark a step as completed and advance the workflow.

        For SEQUENTIAL: activate the next step_order.
        For PARALLEL: check if all steps are done.
        For HYBRID: check if all steps in the current group are done,
                    then activate the next group.
        """
        step = await self.step_repo.get_or_404(step_id)
        if step.status != StepStatus.IN_PROGRESS:
            raise WorkflowStateException(message="Step is not in progress.")

        await self.step_repo.update(step_id, status=StepStatus.COMPLETED, completed_at=utc_now())

        workflow = await self.wf_repo.get_with_steps(step.workflow_id)
        if not workflow:
            raise NotFoundException(message="Workflow not found.")

        all_steps = workflow.steps
        non_optional = [s for s in all_steps if not s.is_optional]
        completed = [s for s in non_optional if s.status == StepStatus.COMPLETED or s.id == step_id]

        if len(completed) >= len(non_optional):
            # All required steps completed — workflow complete
            return await self._complete_workflow(workflow)

        # Advance based on workflow type
        if workflow.workflow_type == WorkflowType.SEQUENTIAL:
            await self._advance_sequential(workflow, step.step_order)
        elif workflow.workflow_type == WorkflowType.HYBRID:
            await self._advance_hybrid(workflow, step.step_group)

        # PARALLEL: nothing to advance, just wait for all

        # Newly activated steps receive their invitation at the same durable
        # transaction boundary as the state transition.  TokenService and
        # _queue_signing_invitations make this idempotent on retries.
        refreshed = await self.wf_repo.get_with_steps(workflow.id)
        if refreshed and refreshed.status == WorkflowStatus.ACTIVE:
            newly_active = [s for s in refreshed.steps if s.status == StepStatus.IN_PROGRESS]
            await self._queue_signing_invitations(refreshed, newly_active)

        logger.info("step_completed", step_id=str(step_id), workflow_id=str(workflow.id))
        return {"step_id": step_id, "workflow_status": workflow.status.value}

    async def _advance_sequential(self, workflow: Workflow, current_order: int) -> None:
        """Activate the next step in sequence."""
        next_steps = await self.step_repo.get_next_steps(workflow.id, current_order)
        if next_steps:
            await self.step_repo.update_status(next_steps[0].id, StepStatus.IN_PROGRESS)
            await self.wf_repo.update(workflow.id, current_step_order=next_steps[0].step_order)

    async def _advance_hybrid(self, workflow: Workflow, current_group: int) -> None:
        """If all steps in current group are done, activate next group."""
        group_steps = [s for s in workflow.steps if s.step_group == current_group]
        pending_in_group = [
            s for s in group_steps
            if s.status in (StepStatus.PENDING, StepStatus.IN_PROGRESS)
            and not s.is_optional
        ]

        if not pending_in_group:
            # All required steps in this group are done — activate next group
            all_groups = sorted({step.step_group for step in workflow.steps})
            try:
                current_idx = all_groups.index(current_group)
                next_group = all_groups[current_idx + 1]
                next_group_steps = [s for s in workflow.steps if s.step_group == next_group]
                for ns in next_group_steps:
                    if ns.status == StepStatus.PENDING:
                        await self.step_repo.update_status(ns.id, StepStatus.IN_PROGRESS)
            except (ValueError, IndexError):
                pass  # No more groups

    async def _complete_workflow(self, workflow: Workflow) -> dict:
        """Finalise a workflow as completed."""
        now = utc_now()
        await self.wf_repo.update(
            workflow.id,
            status=WorkflowStatus.COMPLETED,
            completed_at=now,
        )

        await self.audit_repo.create_entry(
            org_id=workflow.org_id,
            user_id=workflow.created_by,
            action=AuditAction.WORKFLOW_COMPLETE,
            resource_type="workflow",
            resource_id=workflow.id,
            description="All required signatures collected — workflow completed",
        )

        creator = await UserRepository(self.db).get_or_404(workflow.created_by)
        existing = await self.notification_repo.get_completion_for_workflow(workflow.id)
        if not existing:
            await self.notification_service.send_workflow_completed(
                recipient_email=creator.email,
                recipient_name=creator.full_name,
                document_title=workflow.document.title if workflow.document else "Document",
                workflow_id=workflow.id,
                org_id=workflow.org_id,
            )

        logger.info("workflow_completed", workflow_id=str(workflow.id))
        return {
            "step_id": None,
            "workflow_status": WorkflowStatus.COMPLETED.value,
            "completed_at": now,
        }

    async def decline_step(self, step_id: UUID, reason: str | None = None) -> dict:
        """Decline a step — cancels the entire workflow."""
        step = await self.step_repo.get_or_404(step_id)
        if step.status != StepStatus.IN_PROGRESS:
            raise WorkflowStateException(message="Step is not in progress.")

        await self.step_repo.update(
            step_id,
            status=StepStatus.DECLINED,
            declined_at=utc_now(),
            decline_reason=reason,
        )

        await self.cancel_workflow(step.workflow_id, reason=f"Step declined: {reason or 'N/A'}")
        return {"step_id": step_id, "workflow_status": WorkflowStatus.CANCELLED.value}

    # ------------------------------------------------------------------
    # Expiry
    # ------------------------------------------------------------------

    async def check_expired_workflows(self) -> int:
        """Expire workflows past their expiration date. Called by Celery beat."""
        expired = await self.wf_repo.get_expired_workflows()
        count = 0
        for wf in expired:
            await self.wf_repo.update(wf.id, status=WorkflowStatus.EXPIRED)
            # Skip all pending steps
            steps = await self.step_repo.get_by_workflow(wf.id)
            for step in steps:
                if step.status in (StepStatus.PENDING, StepStatus.IN_PROGRESS):
                    await self.step_repo.update_status(step.id, StepStatus.SKIPPED)
            count += 1
        if count:
            logger.info("workflows_expired", count=count)
        return count

    # ------------------------------------------------------------------
    # Validation
    # ------------------------------------------------------------------

    def _validate_transition(
        self, current: WorkflowStatus, target: WorkflowStatus
    ) -> None:
        """Ensure the state transition is allowed."""
        allowed = WORKFLOW_TRANSITIONS.get(current, set())
        if target not in allowed:
            raise WorkflowStateException(
                message=f"Cannot transition from {current.value} to {target.value}."
            )