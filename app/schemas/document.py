"""Evolex eSign — Document schemas."""

from __future__ import annotations

import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


# ---------------------------------------------------------------------------
# Request schemas
# ---------------------------------------------------------------------------


class DocumentUpdate(BaseModel):
    """Partial-update payload for a document."""

    title: str | None = Field(
        default=None, min_length=1, max_length=500, description="Document title."
    )
    description: str | None = Field(
        default=None, max_length=2000, description="Document description."
    )


# ---------------------------------------------------------------------------
# Response schemas
# ---------------------------------------------------------------------------


class DocumentUploadResponse(BaseModel):
    """Returned immediately after a successful document upload."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Document ID.")
    title: str = Field(..., description="Document title.")
    file_name: str = Field(..., description="Original file name.")
    file_size: int = Field(..., description="File size in bytes.")
    page_count: int | None = Field(
        default=None, description="Number of pages (PDF)."
    )
    status: str = Field(..., description="Processing status.")
    uploaded_by: uuid.UUID = Field(
        ..., description="ID of the user who uploaded the document."
    )
    created_at: datetime = Field(..., description="Upload timestamp.")


class DocumentResponse(BaseModel):
    """Full document representation."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Document ID.")
    title: str = Field(..., description="Document title.")
    description: str | None = Field(
        default=None, description="Description."
    )
    file_name: str = Field(..., description="Original file name.")
    file_path: str = Field(..., description="Storage path.")
    file_size: int = Field(..., description="Size in bytes.")
    file_hash: str = Field(..., description="SHA-256 hash.")
    mime_type: str = Field(..., description="MIME type.")
    page_count: int | None = Field(
        default=None, description="Number of pages."
    )
    status: str = Field(..., description="Processing status.")
    version: int = Field(default=1, description="Current version number.")
    uploaded_by: uuid.UUID = Field(
        ..., description="Uploader user ID."
    )
    org_id: uuid.UUID | None = Field(
        default=None, description="Organisation ID."
    )
    created_at: datetime = Field(..., description="Creation timestamp.")
    updated_at: datetime | None = Field(
        default=None, description="Last update timestamp."
    )


class DocumentListResponse(BaseModel):
    """Lightweight document summary for list endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Document ID.")
    title: str = Field(..., description="Document title.")
    file_name: str = Field(..., description="Original file name.")
    file_size: int = Field(..., description="Size in bytes.")
    status: str = Field(..., description="Processing status.")
    page_count: int | None = Field(
        default=None, description="Number of pages."
    )
    created_at: datetime = Field(..., description="Creation timestamp.")


class DocumentVersionResponse(BaseModel):
    """Single document version entry."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Version ID.")
    version_number: int = Field(..., description="Version number.")
    file_size: int = Field(..., description="Version file size in bytes.")
    file_hash: str = Field(..., description="SHA-256 hash.")
    change_description: str | None = Field(
        default=None, description="What changed in this version."
    )
    created_at: datetime = Field(..., description="Version creation timestamp.")
