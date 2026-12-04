"""Evolex eSign — Workflow Celery Tasks."""

import asyncio
from app.workers.celery_app import celery_app
from app.core.database import get_db_context
from app.core.logging import get_logger

logger = get_logger(__name__)


@celery_app.task
def check_expired_workflows_task():
    """Check and expire workflows past their expiration date."""
    asyncio.run(_check_expired())


async def _check_expired():
    from app.services.workflow_service import WorkflowService
    async with get_db_context() as db:
        service = WorkflowService(db)
        count = await service.check_expired_workflows()
        if count:
            logger.info("expired_workflows_processed", count=count)
