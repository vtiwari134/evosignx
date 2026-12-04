"""Evolex eSign — PDF Processing Celery Tasks."""

import asyncio
from app.workers.celery_app import celery_app
from app.core.database import get_db_context
from app.core.logging import get_logger

logger = get_logger(__name__)


@celery_app.task
def flatten_document_task(workflow_id: str):
    """Flatten a completed workflow's PDF with all signatures applied."""
    asyncio.run(_flatten(workflow_id))


async def _flatten(workflow_id: str):
    from uuid import UUID
    from pathlib import Path
    from app.repositories.workflow import WorkflowRepository
    from app.services.services import PDFService

    async with get_db_context() as db:
        wf_repo = WorkflowRepository(db)
        workflow = await wf_repo.get_with_steps(UUID(workflow_id))
        if not workflow:
            logger.error("workflow_not_found_for_flatten", id=workflow_id)
            return

        pdf_svc = PDFService()
        file_path = Path(workflow.document.file_path) if hasattr(workflow, 'document') else None
        if file_path and file_path.exists():
            output = await pdf_svc.flatten_pdf(file_path)
            logger.info("pdf_flattened", workflow_id=workflow_id, output=str(output))
