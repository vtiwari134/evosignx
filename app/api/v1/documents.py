"""Evolex eSign — Document Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, File, Form, Query, UploadFile
from fastapi.responses import FileResponse
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.document import DocumentUpdate
from app.services.document_service import DocumentService

router = APIRouter()


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    title: str = Form(...),
    description: str | None = Form(None),
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = DocumentService(db)
    doc = await service.upload_document(file, title, description, current_user.org_id, current_user.id)
    await db.commit()
    return success_response(
        data={"id": str(doc.id), "title": doc.title, "file_name": doc.file_name,
              "page_count": doc.page_count, "file_size": doc.file_size},
        message="Document uploaded successfully.",
    )


@router.get("")
async def list_documents(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
                          current_user: User = Depends(get_current_active_user),
                          db: AsyncSession = Depends(get_db)):
    service = DocumentService(db)
    items, total = await service.list_documents(current_user.org_id, page, page_size)
    return paginated_response(
        items=[{"id": str(d.id), "title": d.title, "file_name": d.file_name,
                "status": d.status.value, "page_count": d.page_count} for d in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/{doc_id}")
async def get_document(doc_id: UUID, current_user: User = Depends(get_current_active_user),
                       db: AsyncSession = Depends(get_db)):
    service = DocumentService(db)
    doc = await service.get_document(doc_id)
    return success_response(data=doc.to_dict())


@router.put("/{doc_id}")
async def update_document(doc_id: UUID, body: DocumentUpdate,
                           current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = DocumentService(db)
    doc = await service.update_document(doc_id, body.model_dump(exclude_unset=True))
    await db.commit()
    return success_response(data={"id": str(doc.id)}, message="Document updated.")


@router.delete("/{doc_id}")
async def delete_document(doc_id: UUID, current_user: User = Depends(get_current_active_user),
                           db: AsyncSession = Depends(get_db)):
    service = DocumentService(db)
    await service.delete_document(doc_id)
    await db.commit()
    return success_response(message="Document deleted.")


@router.get("/{doc_id}/download")
async def download_document(doc_id: UUID, current_user: User = Depends(get_current_active_user),
                             db: AsyncSession = Depends(get_db)):
    service = DocumentService(db)
    file_path = await service.download_document(doc_id)
    return FileResponse(str(file_path), media_type="application/pdf", filename=file_path.name)


@router.post("/{doc_id}/versions")
async def create_version(
    doc_id: UUID,
    file: UploadFile = File(...),
    description: str | None = Form(None),
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = DocumentService(db)
    version = await service.create_version(doc_id, file, description, current_user.id)
    await db.commit()
    return success_response(
        data={"version_number": version.version_number},
        message="New version uploaded.",
    )
