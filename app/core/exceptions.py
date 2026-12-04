"""
Evolex eSign — Custom Exception Hierarchy.

All application exceptions derive from ``AppException`` so they can be
caught uniformly by the global error-handler middleware.
"""

from __future__ import annotations

from typing import Any


class AppException(Exception):
    """Base exception for all application errors."""

    status_code: int = 500
    error_code: str = "INTERNAL_ERROR"
    message: str = "An unexpected error occurred."

    def __init__(
        self,
        message: str | None = None,
        *,
        status_code: int | None = None,
        error_code: str | None = None,
        details: dict[str, Any] | None = None,
    ) -> None:
        self.message = message or self.__class__.message
        if status_code is not None:
            self.status_code = status_code
        if error_code is not None:
            self.error_code = error_code
        self.details = details or {}
        super().__init__(self.message)


# ---------------------------------------------------------------------------
# 4xx Client Errors
# ---------------------------------------------------------------------------

class BadRequestException(AppException):
    status_code = 400
    error_code = "BAD_REQUEST"
    message = "The request was invalid."


class ValidationException(AppException):
    status_code = 422
    error_code = "VALIDATION_ERROR"
    message = "Validation failed."

    def __init__(self, errors: list[dict[str, Any]] | None = None, **kwargs: Any) -> None:
        super().__init__(**kwargs)
        self.validation_errors = errors or []


class UnauthorizedException(AppException):
    status_code = 401
    error_code = "UNAUTHORIZED"
    message = "Authentication is required."


class ForbiddenException(AppException):
    status_code = 403
    error_code = "FORBIDDEN"
    message = "You do not have permission to perform this action."


class NotFoundException(AppException):
    status_code = 404
    error_code = "NOT_FOUND"
    message = "The requested resource was not found."


class ConflictException(AppException):
    status_code = 409
    error_code = "CONFLICT"
    message = "The request conflicts with the current state."


class RateLimitException(AppException):
    status_code = 429
    error_code = "RATE_LIMITED"
    message = "Too many requests. Please try again later."


class GoneException(AppException):
    status_code = 410
    error_code = "GONE"
    message = "The resource is no longer available."


# ---------------------------------------------------------------------------
# 5xx Server Errors
# ---------------------------------------------------------------------------

class ServiceUnavailableException(AppException):
    status_code = 503
    error_code = "SERVICE_UNAVAILABLE"
    message = "The service is temporarily unavailable."


class ExternalServiceException(AppException):
    status_code = 502
    error_code = "EXTERNAL_SERVICE_ERROR"
    message = "An external service returned an error."


# ---------------------------------------------------------------------------
# Domain-Specific Errors
# ---------------------------------------------------------------------------

class InvalidTokenException(UnauthorizedException):
    error_code = "INVALID_TOKEN"
    message = "The provided token is invalid or expired."


class TokenExpiredException(UnauthorizedException):
    error_code = "TOKEN_EXPIRED"
    message = "The token has expired."


class OTPExpiredException(BadRequestException):
    error_code = "OTP_EXPIRED"
    message = "The OTP has expired."


class OTPMaxAttemptsException(BadRequestException):
    error_code = "OTP_MAX_ATTEMPTS"
    message = "Maximum OTP verification attempts exceeded."


class InvalidOTPException(BadRequestException):
    error_code = "INVALID_OTP"
    message = "The provided OTP is incorrect."


class WorkflowStateException(BadRequestException):
    error_code = "INVALID_WORKFLOW_STATE"
    message = "The workflow cannot transition to the requested state."


class DocumentProcessingException(AppException):
    status_code = 500
    error_code = "DOCUMENT_PROCESSING_ERROR"
    message = "An error occurred while processing the document."


class FileValidationException(BadRequestException):
    error_code = "FILE_VALIDATION_ERROR"
    message = "The uploaded file failed validation."


class EncryptionException(AppException):
    status_code = 500
    error_code = "ENCRYPTION_ERROR"
    message = "An encryption/decryption error occurred."


class TenantSchemaException(AppException):
    status_code = 500
    error_code = "TENANT_SCHEMA_ERROR"
    message = "Failed to initialise tenant schema."
