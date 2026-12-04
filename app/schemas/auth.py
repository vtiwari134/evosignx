"""Evolex eSign — Authentication & authorisation schemas."""

from __future__ import annotations

import re
import uuid

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
)


# ---------------------------------------------------------------------------
# Password validation helper
# ---------------------------------------------------------------------------
_PASSWORD_PATTERN = re.compile(
    r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{}|;:',.<>?/`~])"
)


def _validate_password_strength(value: str) -> str:
    """Ensure the password meets complexity requirements.

    Rules:
    - At least one uppercase letter
    - At least one lowercase letter
    - At least one digit
    - At least one special character
    """
    if not _PASSWORD_PATTERN.search(value):
        raise ValueError(
            "Password must contain at least one uppercase letter, "
            "one lowercase letter, one digit, and one special character."
        )
    return value


# ---------------------------------------------------------------------------
# Embedded helpers
# ---------------------------------------------------------------------------


class UserBasic(BaseModel):
    """Minimal user representation embedded in auth responses."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID = Field(..., description="User ID.")
    email: str = Field(..., description="User email address.")
    first_name: str = Field(..., description="First name.")
    last_name: str = Field(..., description="Last name.")
    org_id: uuid.UUID | None = Field(
        default=None, description="Organisation ID."
    )


# ---------------------------------------------------------------------------
# Request / Response schemas
# ---------------------------------------------------------------------------


class LoginRequest(BaseModel):
    """Credentials for email/password login."""

    email: EmailStr = Field(..., description="Account email.")
    password: str = Field(
        ..., min_length=8, description="Account password."
    )

    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "email": "admin@evolex.io",
                    "password": "Str0ng!Pass",
                }
            ]
        }
    )


class LoginResponse(BaseModel):
    """Successful login payload."""

    model_config = ConfigDict(from_attributes=True)

    access_token: str = Field(..., description="JWT access token.")
    refresh_token: str = Field(..., description="JWT refresh token.")
    token_type: str = Field(default="bearer", description="Token type.")
    expires_in: int = Field(
        ..., description="Access-token lifetime in seconds."
    )
    user: UserBasic = Field(..., description="Authenticated user info.")


class RefreshTokenRequest(BaseModel):
    """Body for the token-refresh endpoint."""

    refresh_token: str = Field(
        ..., description="Previously issued refresh token."
    )


class TokenResponse(BaseModel):
    """Response after a successful token refresh."""

    model_config = ConfigDict(from_attributes=True)

    access_token: str = Field(..., description="New JWT access token.")
    refresh_token: str = Field(..., description="New JWT refresh token.")
    token_type: str = Field(default="bearer", description="Token type.")
    expires_in: int = Field(
        ..., description="Access-token lifetime in seconds."
    )


class PasswordResetRequest(BaseModel):
    """Initiate a password-reset flow."""

    email: EmailStr = Field(
        ..., description="Email address of the account."
    )


class PasswordResetConfirm(BaseModel):
    """Complete a password-reset with the emailed token."""

    token: str = Field(..., description="Password-reset token.")
    new_password: str = Field(
        ..., min_length=8, description="New password."
    )

    @field_validator("new_password")
    @classmethod
    def password_strength(cls, value: str) -> str:
        """Validate password complexity."""
        return _validate_password_strength(value)


class ChangePasswordRequest(BaseModel):
    """Change password for the currently authenticated user."""

    current_password: str = Field(
        ..., min_length=8, description="Current password."
    )
    new_password: str = Field(
        ..., min_length=8, description="New password."
    )

    @field_validator("new_password")
    @classmethod
    def password_strength(cls, value: str) -> str:
        """Validate password complexity."""
        return _validate_password_strength(value)
