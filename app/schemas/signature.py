"""
Evolex eSign — Signature Schemas.
"""

from __future__ import annotations

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.signature import SignatureFieldType, SignatureType


class SignatureFieldCreate(BaseModel):
    field_type: SignatureFieldType
    page_number: int = Field(ge=1)
    x_position: float = Field(ge=0)
    y_position: float = Field(ge=0)
    width: float = Field(gt=0)
    height: float = Field(gt=0)
    is_required: bool = True
    label: str | None = None
    placeholder: str | None = None


class SignatureFieldResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    workflow_step_id: UUID
    document_id: UUID
    field_type: SignatureFieldType
    page_number: int
    x_position: float
    y_position: float
    width: float
    height: float
    is_required: bool
    label: str | None = None
    placeholder: str | None = None
    value: str | None = None
    captured_signature: "SignatureCaptureResponse | None" = None
    created_at: datetime


class SignatureCaptureRequest(BaseModel):
    signature_field_id: UUID
    signature_type: SignatureType
    signature_data: str = Field(min_length=1, description="Base64-encoded signature data")
    font_name: str | None = Field(default=None, description="Font name for TYPED signatures")


class SigningOtpRequest(BaseModel):
    """Recipient identity used to request an OTP for a public signing link."""

    email: EmailStr


class SigningOtpValidationRequest(SigningOtpRequest):
    """OTP supplied by a signer after receiving it by email."""

    otp_code: str = Field(min_length=1, max_length=32)


class SignatureCaptureResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    signature_field_id: UUID
    signatory_id: UUID
    signature_type: SignatureType
    captured_at: datetime
    created_at: datetime
