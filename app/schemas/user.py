"""Evolex eSign — User management schemas."""

from __future__ import annotations

import re
import uuid
from datetime import datetime

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
)


# ---------------------------------------------------------------------------
# Password validation
# ---------------------------------------------------------------------------
_PASSWORD_PATTERN = re.compile(
    r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{}|;:',.<>?/`~])"
)


def _validate_password_strength(value: str) -> str:
    """Ensure password meets complexity requirements."""
    if not _PASSWORD_PATTERN.search(value):
        raise ValueError(
            "Password must contain at least one uppercase letter, "
            "one lowercase letter, one digit, and one special character."
        )
    return value


# ---------------------------------------------------------------------------
# Request schemas
# ---------------------------------------------------------------------------


class UserCreate(BaseModel):
    """Payload for creating a new user."""

    email: EmailStr = Field(..., description="User email address.")
    password: str = Field(
        ..., min_length=8, max_length=128, description="User password."
    )
    full_name: str = Field(
        ..., min_length=1, max_length=200, description="Full name."
    )
    employee_code: str | None = Field(
        default=None, max_length=100, description="Employee code."
    )
    phone: str | None = Field(
        default=None, max_length=20, description="Phone number."
    )
    role_ids: list[uuid.UUID] | None = Field(
        default=None, description="Role IDs to assign on creation."
    )

    @field_validator("password")
    @classmethod
    def password_strength(cls, value: str) -> str:
        """Validate password complexity."""
        return _validate_password_strength(value)

    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "email": "jane.doe@acme.com",
                    "password": "Str0ng!Pass",
                    "full_name": "Jane Doe",
                }
            ]
        }
    )


class UserUpdate(BaseModel):
    """Partial-update payload for an existing user."""

    full_name: str | None = Field(
        default=None, min_length=1, max_length=200, description="Full name."
    )
    phone: str | None = Field(
        default=None, max_length=20, description="Phone number."
    )
    employee_code: str | None = Field(
        default=None, max_length=100, description="Employee code."
    )
    profile_image_url: str | None = Field(
        default=None, max_length=500, description="Profile image URL."
    )
    status: str | None = Field(
        default=None, max_length=20, description="User status (active/inactive)."
    )


# ---------------------------------------------------------------------------
# Response schemas
# ---------------------------------------------------------------------------


class UserResponse(BaseModel):
    """Full user representation (excludes sensitive fields like password_hash, locked_until)."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="User ID.")
    email: str = Field(..., description="Email address.")
    full_name: str = Field(..., description="Full name.")
    first_name: str = Field(..., description="First name (derived).")
    last_name: str = Field(..., description="Last name (derived).")
    employee_code: str | None = Field(default=None, description="Employee code.")
    phone: str | None = Field(default=None, description="Phone number.")
    profile_image_url: str | None = Field(default=None, description="Profile image URL.")
    status: str = Field(default="active", description="User status.")
    is_active: bool = Field(..., description="Active flag (derived).")
    is_email_verified: bool = Field(default=False, description="Email verified.")
    mfa_enabled: bool = Field(default=False, description="MFA enabled.")
    last_login_at: datetime | None = Field(
        default=None, description="Last login timestamp."
    )
    failed_login_attempts: int = Field(
        default=0, description="Failed login attempts."
    )
    organization_id: uuid.UUID = Field(
        ..., description="Organisation ID."
    )
    created_at: datetime = Field(..., description="Creation timestamp.")
    updated_at: datetime | None = Field(
        default=None, description="Last update timestamp."
    )


class UserListResponse(BaseModel):
    """Lightweight user summary for list endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="User ID.")
    email: str = Field(..., description="Email address.")
    full_name: str = Field(..., description="Full name.")
    first_name: str = Field(..., description="First name (derived).")
    last_name: str = Field(..., description="Last name (derived).")
    status: str = Field(default="active", description="User status.")
    is_active: bool = Field(..., description="Active flag (derived).")
    is_email_verified: bool = Field(default=False, description="Email verified.")
    last_login_at: datetime | None = Field(
        default=None, description="Last login timestamp."
    )


# ---------------------------------------------------------------------------
# Utility schemas
# ---------------------------------------------------------------------------


class UserRoleAssign(BaseModel):
    """Assign one or more roles to a user."""

    role_ids: list[uuid.UUID] = Field(
        ..., min_length=1, description="Role IDs to assign."
    )


class UserSearchParams(BaseModel):
    """Filters specific to the user search endpoint."""

    email: str | None = Field(
        default=None, description="Filter by email (partial match)."
    )
    name: str | None = Field(
        default=None, description="Filter by name (partial match)."
    )
    is_active: bool | None = Field(
        default=None, description="Filter by active status."
    )
    role_id: uuid.UUID | None = Field(
        default=None, description="Filter by assigned role."
    )
