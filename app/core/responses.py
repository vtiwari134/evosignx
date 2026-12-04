"""
Evolex eSign — Standardised API Response Models.

Every API endpoint returns an ``ApiResponse`` envelope so that clients can
rely on a consistent top-level structure.
"""

from __future__ import annotations

from typing import Any, Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    """Uniform API response envelope."""

    success: bool = True
    message: str = "Operation completed successfully."
    data: T | None = None
    errors: list[dict[str, Any]] = Field(default_factory=list)

    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "message": "Operation completed successfully.",
                "data": {},
                "errors": [],
            }
        }


class PaginatedMeta(BaseModel):
    """Pagination metadata included in paginated responses."""

    page: int = 1
    page_size: int = 20
    total_items: int = 0
    total_pages: int = 0
    has_next: bool = False
    has_previous: bool = False


class PaginatedResponse(BaseModel, Generic[T]):
    """Paginated API response with metadata."""

    success: bool = True
    message: str = "Operation completed successfully."
    data: list[T] = Field(default_factory=list)
    meta: PaginatedMeta = Field(default_factory=PaginatedMeta)
    errors: list[dict[str, Any]] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# Helper constructors
# ---------------------------------------------------------------------------

def success_response(
    data: Any = None,
    message: str = "Operation completed successfully.",
) -> dict[str, Any]:
    """Build a success response dict."""
    return {
        "success": True,
        "message": message,
        "data": data,
        "errors": [],
    }


def error_response(
    message: str = "An error occurred.",
    errors: list[dict[str, Any]] | None = None,
    status_code: int = 400,
) -> dict[str, Any]:
    """Build an error response dict."""
    return {
        "success": False,
        "message": message,
        "data": None,
        "errors": errors or [],
    }


def paginated_response(
    items: list[Any],
    total: int,
    page: int,
    page_size: int,
    message: str = "Operation completed successfully.",
) -> dict[str, Any]:
    """Build a paginated response dict."""
    total_pages = (total + page_size - 1) // page_size if page_size > 0 else 0
    return {
        "success": True,
        "message": message,
        "data": items,
        "meta": {
            "page": page,
            "page_size": page_size,
            "total_items": total,
            "total_pages": total_pages,
            "has_next": page < total_pages,
            "has_previous": page > 1,
        },
        "errors": [],
    }
