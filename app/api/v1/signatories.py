"""Evolex eSign — Signatory Routes."""

from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import paginated_response, success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.signatory import SignatoryBulkImport, SignatoryCreate, SignatoryUpdate
from app.services.signatory_service import SignatoryService

router = APIRouter()


@router.post("")
async def create_signatory(body: SignatoryCreate, current_user: User = Depends(get_current_active_user),
                            db: AsyncSession = Depends(get_db)):
    service = SignatoryService(db)
    sig = await service.create_signatory(body.model_dump(), current_user.org_id, current_user.id)
    return success_response(data={"id": str(sig.id)}, message="Signatory created.")


@router.get("")
async def list_signatories(page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100),
                            current_user: User = Depends(get_current_active_user),
                            db: AsyncSession = Depends(get_db)):
    service = SignatoryService(db)
    items, total = await service.list_signatories(current_user.org_id, page, page_size)
    return paginated_response(
        items=[{"id": str(s.id), "email": s.email, "name": s.name,
                "signatory_type": s.signatory_type.value} for s in items],
        total=total, page=page, page_size=page_size,
    )


@router.get("/{signatory_id}")
async def get_signatory(signatory_id: UUID, current_user: User = Depends(get_current_active_user),
                        db: AsyncSession = Depends(get_db)):
    service = SignatoryService(db)
    sig = await service.get_signatory(signatory_id)
    return success_response(data=sig.to_dict())


@router.put("/{signatory_id}")
async def update_signatory(signatory_id: UUID, body: SignatoryUpdate,
                            current_user: User = Depends(get_current_active_user),
                            db: AsyncSession = Depends(get_db)):
    service = SignatoryService(db)
    sig = await service.update_signatory(signatory_id, body.model_dump(exclude_unset=True))
    return success_response(data={"id": str(sig.id)}, message="Signatory updated.")


@router.delete("/{signatory_id}")
async def delete_signatory(signatory_id: UUID, current_user: User = Depends(get_current_active_user),
                            db: AsyncSession = Depends(get_db)):
    service = SignatoryService(db)
    await service.delete_signatory(signatory_id)
    return success_response(message="Signatory deleted.")


@router.post("/bulk-import")
async def bulk_import(body: SignatoryBulkImport, current_user: User = Depends(get_current_active_user),
                      db: AsyncSession = Depends(get_db)):
    service = SignatoryService(db)
    result = await service.bulk_import(
        [s.model_dump() for s in body.signatories], current_user.org_id, current_user.id
    )
    return success_response(data=result, message="Bulk import completed.")
