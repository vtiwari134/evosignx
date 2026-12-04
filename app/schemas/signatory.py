"""Evolex eSign — Signatory schemas."""

from __future__ import annotations

import uuid
from datetime import datetime
from enum import Enum
from typing import Any

from pydantic import BaseModel, ConfigDict, EmailStr, Field


# ---------------------------------------------------------------------------
# Enums
# ---------------------------------------------------------------------------


class SignatoryType(str, Enum):
    """Whether the signatory belongs to the organisation or is external."""

    INTERNAL = "INTERNAL"
    EXTERNAL = "EXTERNAL"


# ---------------------------------------------------------------------------
# Request schemas
# ---------------------------------------------------------------------------


class SignatoryCreate(BaseModel):
    """Payload for registering a new signatory."""

    email: EmailStr = Field(..., description="Signatory email address.")
    name: str = Field(
        ..., min_length=1, max_length=255, description="Signatory full name."
    )
    phone: str | None = Field(
        default=None, max_length=20, description="Phone number."
    )
    company: str | None = Field(
        default=None, max_length=255, description="Company or organisation name."
    )
    signatory_type: SignatoryType = Field(
        ..., description="INTERNAL or EXTERNAL signatory."
    )

    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "email": "signer@partner.com",
                    "name": "Alex Johnson",
                    "signatory_type": "EXTERNAL",
                }
            ]
        }
    )


class SignatoryUpdate(BaseModel):
    """Partial-update payload for a signatory."""

    name: str | None = Field(
        default=None, min_length=1, max_length=255, description="Full name."
    )
    phone: str | None = Field(
        default=None, max_length=20, description="Phone number."
    )
    company: str | None = Field(
        default=None, max_length=255, description="Company name."
    )
    is_active: bool | None = Field(
        default=None, description="Active flag."
    )


# ---------------------------------------------------------------------------
# Response schemas
# ---------------------------------------------------------------------------


class SignatoryResponse(BaseModel):
    """Full signatory representation."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Signatory ID.")
    email: str = Field(..., description="Email address.")
    name: str = Field(..., description="Full name.")
    phone: str | None = Field(default=None, description="Phone number.")
    company: str | None = Field(default=None, description="Company name.")
    signatory_type: SignatoryType = Field(
        ..., description="INTERNAL or EXTERNAL."
    )
    is_active: bool = Field(..., description="Active flag.")
    org_id: uuid.UUID | None = Field(
        default=None, description="Organisation ID."
    )
    created_at: datetime = Field(..., description="Creation timestamp.")
    updated_at: datetime | None = Field(
        default=None, description="Last update timestamp."
    )


# ---------------------------------------------------------------------------
# Bulk operations
# ---------------------------------------------------------------------------


class SignatoryBulkImport(BaseModel):
    """Bulk-import a list of signatories."""

    signatories: list[SignatoryCreate] = Field(
        ..., min_length=1, description="Signatories to import."
    )


class SignatoryBulkResult(BaseModel):
    """Result summary for a bulk-import operation."""

    created: int = Field(..., description="Number of signatories created.")
    failed: int = Field(..., description="Number of signatories that failed.")
    errors: list[dict[str, Any]] = Field(
        default_factory=list,
        description="Per-record error details.",
    )
