"""Evolex eSign — Workflow & WorkflowStep Repositories."""

from __future__ import annotations

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.workflow import StepStatus, Workflow, WorkflowStatus, WorkflowStep
from app.repositories.base import BaseRepository
from app.utils.datetime_utils import utc_now


class WorkflowRepository(BaseRepository[Workflow]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(Workflow, session)

    async def get_with_steps(self, workflow_id: UUID, for_update: bool = False) -> Workflow | None:
        stmt = (
            select(Workflow)
            .options(
                selectinload(Workflow.document),
                selectinload(Workflow.steps).selectinload(WorkflowStep.signatory),
                selectinload(Workflow.steps).selectinload(WorkflowStep.signature_fields),
            )
            .where(Workflow.id == workflow_id, Workflow.deleted_at.is_(None))
        )
        if for_update:
            stmt = stmt.with_for_update()
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_by_document(self, document_id: UUID) -> list[Workflow]:
        stmt = select(Workflow).where(
            Workflow.document_id == document_id, Workflow.deleted_at.is_(None)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_by_status(self, status: WorkflowStatus, org_id: UUID) -> list[Workflow]:
        stmt = select(Workflow).where(
            Workflow.status == status, Workflow.org_id == org_id, Workflow.deleted_at.is_(None)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_expired_workflows(self) -> list[Workflow]:
        now = utc_now()
        stmt = select(Workflow).where(
            Workflow.status == WorkflowStatus.ACTIVE,
            Workflow.expires_at.isnot(None),
            Workflow.expires_at < now,
            Workflow.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def update_status(self, workflow_id: UUID, status: WorkflowStatus) -> Workflow:
        return await self.update(workflow_id, status=status)


class WorkflowStepRepository(BaseRepository[WorkflowStep]):
    def __init__(self, session: AsyncSession) -> None:
        super().__init__(WorkflowStep, session)

    async def get_by_workflow(self, workflow_id: UUID) -> list[WorkflowStep]:
        stmt = (
            select(WorkflowStep)
            .where(WorkflowStep.workflow_id == workflow_id, WorkflowStep.deleted_at.is_(None))
            .order_by(WorkflowStep.step_order)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_with_workflow_and_document(self, step_id: UUID) -> WorkflowStep | None:
        """Resolve a step with only the workflow document it is allowed to sign."""
        stmt = (
            select(WorkflowStep)
            .options(selectinload(WorkflowStep.workflow).selectinload(Workflow.document))
            .where(WorkflowStep.id == step_id, WorkflowStep.deleted_at.is_(None))
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_active_steps(self, workflow_id: UUID) -> list[WorkflowStep]:
        stmt = select(WorkflowStep).where(
            WorkflowStep.workflow_id == workflow_id,
            WorkflowStep.status == StepStatus.IN_PROGRESS,
            WorkflowStep.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_next_steps(self, workflow_id: UUID, current_order: int) -> list[WorkflowStep]:
        stmt = (
            select(WorkflowStep)
            .where(
                WorkflowStep.workflow_id == workflow_id,
                WorkflowStep.step_order > current_order,
                WorkflowStep.status == StepStatus.PENDING,
                WorkflowStep.deleted_at.is_(None),
            )
            .order_by(WorkflowStep.step_order)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def update_status(self, step_id: UUID, status: StepStatus) -> WorkflowStep:
        return await self.update(step_id, status=status)

    async def get_by_signatory(self, signatory_id: UUID) -> list[WorkflowStep]:
        stmt = select(WorkflowStep).where(
            WorkflowStep.signatory_id == signatory_id, WorkflowStep.deleted_at.is_(None)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())
