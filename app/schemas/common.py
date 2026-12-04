"""Evolex eSign — Common shared schemas."""

from __future__ import annotations

import uuid
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field


class PaginationParams(BaseModel):
    """Query parameters for paginated list endpoints."""

    model_config = ConfigDict(from_attributes=True)

    page: int = Field(default=1, ge=1, description="Page number (1-indexed).")
    page_size: int = Field(
        default=20, ge=1, le=100, description="Number of items per page."
    )
    sort_by: str | None = Field(
        default=None, description="Field name to sort by."
    )
    sort_order: Literal["asc", "desc"] = Field(
        default="desc", description="Sort direction."
    )


class SearchParams(BaseModel):
    """Generic full-text search and filter parameters."""

    model_config = ConfigDict(from_attributes=True)

    query: str | None = Field(
        default=None, description="Free-text search query."
    )
    filters: dict[str, Any] | None = Field(
        default=None,
        description="Key-value pairs used as additional filters.",
    )


class BulkDeleteRequest(BaseModel):
    """Request body for bulk-delete operations."""

    ids: list[uuid.UUID] = Field(
        ..., min_length=1, description="List of resource UUIDs to delete."
    )


class IdResponse(BaseModel):
    """Minimal response returning only the created/affected resource ID."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Resource identifier.")
