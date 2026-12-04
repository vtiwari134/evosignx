"""
Evolex eSign — Generic Async CRUD Repository.

Provides reusable data-access methods for all domain models.
"""

from __future__ import annotations

from typing import Any, Generic, TypeVar
from uuid import UUID

from sqlalchemy import Select, delete, func, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import NotFoundException
from app.models.base import BaseModel

ModelType = TypeVar("ModelType", bound=BaseModel)


class BaseRepository(Generic[ModelType]):
    """Generic async repository with standard CRUD operations."""

    def __init__(self, model: type[ModelType], session: AsyncSession) -> None:
        self.model = model
        self.session = session

    # ------------------------------------------------------------------
    # CREATE
    # ------------------------------------------------------------------
    async def create(self, **kwargs: Any) -> ModelType:
        """Insert a new record and return it."""
        instance = self.model(**kwargs)
        self.session.add(instance)
        await self.session.flush()
        await self.session.refresh(instance)
        return instance

    # ------------------------------------------------------------------
    # READ
    # ------------------------------------------------------------------
    async def get_by_id(self, id: UUID) -> ModelType | None:
        """Return a record by primary key, or ``None``."""
        stmt = select(self.model).where(
            self.model.id == id,
            self.model.deleted_at.is_(None),
        )
        result = await self.session.execute(stmt)
        return result.scalars().first()

    async def get_or_404(self, id: UUID) -> ModelType:
        """Return a record by primary key, or raise ``NotFoundException``."""
        instance = await self.get_by_id(id)
        if instance is None:
            raise NotFoundException(
                message=f"{self.model.__name__} with id '{id}' not found."
            )
        return instance

    async def get_all(
        self,
        skip: int = 0,
        limit: int = 100,
        filters: dict[str, Any] | None = None,
    ) -> list[ModelType]:
        """Return a list of records with optional filters."""
        stmt = self._apply_filters(
            select(self.model).where(self.model.deleted_at.is_(None)),
            filters,
        )
        stmt = stmt.offset(skip).limit(limit)
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def exists(self, **kwargs: Any) -> bool:
        """Check if a record matching the given kwargs exists."""
        stmt = select(func.count()).select_from(self.model).where(
            self.model.deleted_at.is_(None)
        )
        for key, value in kwargs.items():
            if hasattr(self.model, key):
                stmt = stmt.where(getattr(self.model, key) == value)
        result = await self.session.execute(stmt)
        return (result.scalar() or 0) > 0

    # ------------------------------------------------------------------
    # UPDATE
    # ------------------------------------------------------------------
    async def update(self, id: UUID, **kwargs: Any) -> ModelType:
        """Update a record and return the refreshed instance."""
        instance = await self.get_or_404(id)
        for key, value in kwargs.items():
            if hasattr(instance, key):
                setattr(instance, key, value)
        await self.session.flush()
        await self.session.refresh(instance)
        return instance

    # ------------------------------------------------------------------
    # DELETE
    # ------------------------------------------------------------------
    async def delete(self, id: UUID) -> bool:
        """Soft-delete a record."""
        from app.utils.datetime_utils import utc_now

        instance = await self.get_or_404(id)
        instance.deleted_at = utc_now()
        await self.session.flush()
        return True

    async def hard_delete(self, id: UUID) -> bool:
        """Permanently delete a record."""
        stmt = delete(self.model).where(self.model.id == id)
        result = await self.session.execute(stmt)
        return (result.rowcount or 0) > 0

    # ------------------------------------------------------------------
    # COUNTING / PAGINATION
    # ------------------------------------------------------------------
    async def count(self, filters: dict[str, Any] | None = None) -> int:
        """Count records matching optional filters."""
        stmt = select(func.count()).select_from(self.model).where(
            self.model.deleted_at.is_(None)
        )
        stmt = self._apply_count_filters(stmt, filters)
        result = await self.session.execute(stmt)
        return result.scalar() or 0

    async def paginate(
        self,
        page: int = 1,
        page_size: int = 20,
        filters: dict[str, Any] | None = None,
        sort_by: str | None = None,
        sort_order: str = "desc",
    ) -> tuple[list[ModelType], int]:
        """Return a page of records plus total count."""
        base = select(self.model).where(self.model.deleted_at.is_(None))
        base = self._apply_filters(base, filters)

        # Sorting
        if sort_by and hasattr(self.model, sort_by):
            col = getattr(self.model, sort_by)
            base = base.order_by(col.desc() if sort_order == "desc" else col.asc())
        else:
            base = base.order_by(self.model.created_at.desc())

        # Count
        total = await self.count(filters)

        # Page
        offset = (page - 1) * page_size
        stmt = base.offset(offset).limit(page_size)
        result = await self.session.execute(stmt)
        items = list(result.scalars().all())

        return items, total

    # ------------------------------------------------------------------
    # Helpers
    # ------------------------------------------------------------------
    def _apply_filters(
        self, stmt: Select, filters: dict[str, Any] | None
    ) -> Select:
        """Apply simple equality filters to a SELECT statement."""
        if not filters:
            return stmt
        for key, value in filters.items():
            if value is not None and hasattr(self.model, key):
                stmt = stmt.where(getattr(self.model, key) == value)
        return stmt

    def _apply_count_filters(self, stmt: Select, filters: dict[str, Any] | None) -> Select:
        if not filters:
            return stmt
        for key, value in filters.items():
            if value is not None and hasattr(self.model, key):
                stmt = stmt.where(getattr(self.model, key) == value)
        return stmt
