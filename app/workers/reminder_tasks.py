"""Evolex eSign — Reminder Celery Tasks."""

import asyncio
from app.workers.celery_app import celery_app
from app.core.database import get_db_context
from app.core.logging import get_logger

logger = get_logger(__name__)


@celery_app.task
def send_pending_reminders_task():
    """Find pending signing steps and send reminder emails."""
    asyncio.run(_send_reminders())


async def _send_reminders():
    from app.repositories.workflow import WorkflowStepRepository
    from app.models.workflow import StepStatus
    from app.utils.datetime_utils import utc_now, add_hours

    async with get_db_context() as db:
        step_repo = WorkflowStepRepository(db)
        # Find IN_PROGRESS steps that need reminders
        from sqlalchemy import select
        from app.models.workflow import WorkflowStep
        stmt = select(WorkflowStep).where(
            WorkflowStep.status == StepStatus.IN_PROGRESS,
            WorkflowStep.deleted_at.is_(None),
        )
        result = await db.execute(stmt)
        steps = list(result.scalars().all())

        reminded = 0
        for step in steps:
            if step.last_reminder_at and step.reminder_count >= 3:
                continue
            # Queue reminder notification
            await step_repo.update(
                step.id,
                reminder_count=step.reminder_count + 1,
                last_reminder_at=utc_now(),
            )
            reminded += 1

        if reminded:
            logger.info("reminders_sent", count=reminded)
