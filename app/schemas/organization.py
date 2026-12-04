"""Evolex eSign — Organisation schemas."""

from __future__ import annotations

import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class OrganizationCreate(BaseModel):
    """Payload for creating a new organisation (tenant)."""

    name: str = Field(
        ..., min_length=1, max_length=255, description="Organisation name."
    )
    code: str | None = Field(
        default=None,
        max_length=100,
        description="Unique org code (auto-generated from name if omitted).",
    )
    contact_email: str | None = Field(
        default=None,
        max_length=255,
        description="Organisation contact email.",
    )
    contact_phone: str | None = Field(
        default=None,
        max_length=50,
        description="Organisation contact phone.",
    )
    address: str | None = Field(
        default=None,
        description="Organisation address.",
    )
    subscription_plan: str | None = Field(
        default=None,
        max_length=50,
        description="Subscription plan identifier.",
    )
    max_users: int | None = Field(
        default=None, ge=1, description="Maximum allowed users."
    )
    max_documents_per_month: int | None = Field(
        default=None, ge=1, description="Maximum documents per month."
    )

    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "name": "Acme Corp",
                    "contact_email": "admin@acme.com",
                    "subscription_plan": "enterprise",
                    "max_users": 50,
                }
            ]
        }
    )


class OrganizationUpdate(BaseModel):
    """Partial-update payload for an organisation."""

    name: str | None = Field(
        default=None, min_length=1, max_length=255, description="Organisation name."
    )
    contact_email: str | None = Field(
        default=None, max_length=255, description="Contact email."
    )
    contact_phone: str | None = Field(
        default=None, max_length=50, description="Contact phone."
    )
    address: str | None = Field(
        default=None, description="Organisation address."
    )
    logo_url: str | None = Field(
        default=None, max_length=500, description="URL to organisation logo."
    )
    timezone: str | None = Field(
        default=None, max_length=50, description="Organisation timezone."
    )
    status: str | None = Field(
        default=None, max_length=20, description="Organisation status (active/inactive)."
    )
    subscription_plan: str | None = Field(
        default=None, max_length=50, description="Subscription plan."
    )
    max_users: int | None = Field(
        default=None, ge=1, description="Maximum allowed users."
    )
    max_documents_per_month: int | None = Field(
        default=None, ge=1, description="Maximum documents per month."
    )
    data_retention_days: int | None = Field(
        default=None, ge=1, description="Data retention in days."
    )


class OrganizationResponse(BaseModel):
    """Full organisation representation."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Organisation ID.")
    name: str = Field(..., description="Organisation name.")
    code: str | None = Field(default=None, description="Unique org code.")
    slug: str = Field(..., description="URL-friendly slug (derived).")
    contact_email: str | None = Field(default=None, description="Contact email.")
    contact_phone: str | None = Field(default=None, description="Contact phone.")
    logo_url: str | None = Field(default=None, description="Logo URL.")
    timezone: str = Field(default="UTC", description="Timezone.")
    status: str = Field(default="active", description="Status.")
    subscription_plan: str | None = Field(
        default=None, description="Current subscription plan."
    )
    max_users: int | None = Field(default=None, description="Max users.")
    max_documents_per_month: int | None = Field(
        default=None, description="Max documents per month."
    )
    max_documents: int | None = Field(
        default=None, description="Max documents (alias)."
    )
    data_retention_days: int = Field(default=365, description="Data retention days.")
    is_active: bool = Field(..., description="Active flag (derived).")
    created_at: datetime = Field(..., description="Creation timestamp.")
    updated_at: datetime | None = Field(
        default=None, description="Last update timestamp."
    )


class OrganizationListResponse(BaseModel):
    """Lightweight organisation summary for list endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="Organisation ID.")
    name: str = Field(..., description="Organisation name.")
    code: str | None = Field(default=None, description="Unique org code.")
    slug: str = Field(..., description="URL-friendly slug (derived).")
    status: str = Field(default="active", description="Status.")
    is_active: bool = Field(..., description="Active flag (derived).")
    created_at: datetime = Field(..., description="Creation timestamp.")
