"""
Evolex eSign — Pagination Dependencies.

Provides a reusable FastAPI dependency for extracting and validating
pagination query parameters from any list endpoint.
"""

from __future__ import annotations

from dataclasses import dataclass

from fastapi import Query


@dataclass
class PaginationParams:
    """Validated pagination parameters extracted from query strings.

    Attributes:
        page: The 1-based page number.
        page_size: Number of items per page (1–100).
        sort_by: Optional column name to sort by.
        sort_order: Sort direction — ``'asc'`` or ``'desc'``.
    """

    page: int
    page_size: int
    sort_by: str | None
    sort_order: str

    @property
    def offset(self) -> int:
        """Calculate the SQL ``OFFSET`` value for the current page."""
        return (self.page - 1) * self.page_size

    @property
    def limit(self) -> int:
        """Alias for ``page_size``, useful in SQLAlchemy queries."""
        return self.page_size


def get_pagination_params(
    page: int = Query(1, ge=1, description="Page number (1-based)."),
    page_size: int = Query(
        20,
        ge=1,
        le=100,
        description="Number of items per page (1–100).",
    ),
    sort_by: str | None = Query(
        None,
        description="Column name to sort results by.",
    ),
    sort_order: str = Query(
        "desc",
        pattern=r"^(asc|desc)$",
        description="Sort direction: 'asc' or 'desc'.",
    ),
) -> PaginationParams:
    """FastAPI dependency that extracts pagination parameters.

    Usage::

        @router.get("/items")
        async def list_items(
            pagination: PaginationParams = Depends(get_pagination_params),
        ):
            ...

    Args:
        page: The requested page number (≥ 1).
        page_size: Items per page (1–100, default 20).
        sort_by: Optional field name to sort by.
        sort_order: ``'asc'`` or ``'desc'`` (default ``'desc'``).

    Returns:
        A ``PaginationParams`` instance with validated values.
    """
    return PaginationParams(
        page=page,
        page_size=page_size,
        sort_by=sort_by,
        sort_order=sort_order,
    )
