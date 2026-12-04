"""Evolex eSign — Workflow Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.workflow import WorkflowCreate, WorkflowUpdate
from app.services.services import NotificationService
from app.services.workflow_service import WorkflowService

router = APIRouter()


@router.post("")
async def create_workflow(body: WorkflowCreate, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    wf = await service.create_workflow(body.model_dump(), current_user.org_id, current_user.id)
    return success_response(data={"id": str(wf.id)}, message="Workflow created.")


@router.get("")
async def list_workflows(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
                          status: str | None = None,
                          current_user: User = Depends(get_current_active_user),
                          db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    filters = {}
    if status:
        filters["status"] = status
    items, total = await service.list_workflows(current_user.org_id, page, page_size, filters)
    return paginated_response(
        items=[{"id": str(w.id), "title": w.title, "workflow_type": w.workflow_type.value,
                "status": w.status.value, "created_at": str(w.created_at)} for w in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/{workflow_id}")
async def get_workflow(workflow_id: UUID, current_user: User = Depends(get_current_active_user),
                       db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    wf = await service.get_workflow(workflow_id)
    return success_response(data=wf.to_dict())


@router.put("/{workflow_id}")
async def update_workflow(workflow_id: UUID, body: WorkflowUpdate,
                           current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    wf = await service.update_workflow(workflow_id, body.model_dump(exclude_unset=True))
    return success_response(data={"id": str(wf.id)}, message="Workflow updated.")


@router.delete("/{workflow_id}")
async def delete_workflow(workflow_id: UUID, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    await service.delete_workflow(workflow_id)
    return success_response(message="Workflow deleted.")


@router.post("/{workflow_id}/launch")
async def launch_workflow(workflow_id: UUID, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    result = await service.launch_workflow(workflow_id, current_user.org_id)
    pending_notification_ids = result.pop("pending_notification_ids", [])

    # Commit state before workers can read the queued notification IDs.  Mail
    # delivery failures are recorded independently and cannot undo a launch.
    await db.commit()
    dispatched_ids = await NotificationService(db).dispatch_notifications(pending_notification_ids)
    await db.commit()
    result["dispatched_notification_ids"] = dispatched_ids
    return success_response(data=result, message="Workflow launched.")


@router.post("/{workflow_id}/pause")
async def pause_workflow(workflow_id: UUID, current_user: User = Depends(get_current_active_user),
                          db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    await service.pause_workflow(workflow_id)
    return success_response(message="Workflow paused.")


@router.post("/{workflow_id}/resume")
async def resume_workflow(workflow_id: UUID, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    await service.resume_workflow(workflow_id)
    return success_response(message="Workflow resumed.")


@router.post("/{workflow_id}/cancel")
async def cancel_workflow(workflow_id: UUID, reason: str | None = None,
                           current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = WorkflowService(db)
    await service.cancel_workflow(workflow_id, reason)
    return success_response(message="Workflow cancelled.")
