"""Evolex eSign — Role & permission schemas."""

from __future__ import annotations

import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


# ---------------------------------------------------------------------------
# Permission
# ---------------------------------------------------------------------------


class PermissionResponse(BaseModel):
    """Single permission entry."""

    model_config = ConfigDict(from_attributes=True)

    id: int = Field(..., description="Permission ID.")
    name: str = Field(..., description="Human-readable permission name.")
    code: str = Field(..., description="Machine-readable permission code.")
    description: str | None = Field(
        default=None, description="Permission description."
    )
    module: str = Field(
        ..., description="Application module this permission belongs to."
    )


# ---------------------------------------------------------------------------
# Role
# ---------------------------------------------------------------------------


class RoleCreate(BaseModel):
    """Payload for creating a new role."""

    name: str = Field(
        ..., min_length=1, max_length=100, description="Role name."
    )
    description: str | None = Field(
        default=None, max_length=500, description="Role description."
    )

    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "name": "Document Manager",
                    "description": "Can manage documents and workflows.",
                }
            ]
        }
    )


class RoleUpdate(BaseModel):
    """Partial-update payload for a role."""

    name: str | None = Field(
        default=None, min_length=1, max_length=100, description="Role name."
    )
    description: str | None = Field(
        default=None, max_length=500, description="Role description."
    )


class RoleResponse(BaseModel):
    """Full role representation including permissions."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Role ID.")
    name: str = Field(..., description="Role name.")
    code: str = Field(..., description="Unique role code.")
    description: str | None = Field(
        default=None, description="Role description."
    )
    is_active: bool = Field(..., description="Active flag.")
    created_at: datetime = Field(..., description="Creation timestamp.")
    updated_at: datetime | None = Field(
        default=None, description="Last update timestamp."
    )
    permissions: list[PermissionResponse] = Field(
        default_factory=list, description="Permissions assigned to this role."
    )


# ---------------------------------------------------------------------------
# Utility
# ---------------------------------------------------------------------------


class RolePermissionAssign(BaseModel):
    """Assign permissions to a role."""

    permission_ids: list[int] = Field(
        ..., min_length=1, description="Permission IDs to assign."
    )
