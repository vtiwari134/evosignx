"""
Evolex eSign — Global Error Handler Middleware.

Catches all exceptions and converts them into a consistent
``ApiResponse``-shaped JSON body.  Application-specific exceptions
(subclasses of ``AppException``) preserve their status code and error
code; unexpected errors are logged and returned as HTTP 500.
"""

from __future__ import annotations

import traceback
from typing import Any

from fastapi.exceptions import RequestValidationError
from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import JSONResponse, Response

from app.core.exceptions import AppException
from app.core.logging import get_correlation_id, get_logger

logger = get_logger(__name__)


class ErrorHandlerMiddleware(BaseHTTPMiddleware):
    """Catch-all error handler that maps exceptions to ``ApiResponse`` JSON."""

    async def dispatch(
        self,
        request: Request,
        call_next: RequestResponseEndpoint,
    ) -> Response:
        """Execute the downstream handler, catching any raised exceptions.

        Args:
            request: The incoming HTTP request.
            call_next: The next middleware or route handler.

        Returns:
            The upstream response or a JSON error response.
        """
        try:
            return await call_next(request)

        except AppException as exc:
            return self._handle_app_exception(exc)

        except RequestValidationError as exc:
            return self._handle_validation_error(exc)

        except Exception as exc:
            return self._handle_unexpected_error(exc)

    # -----------------------------------------------------------------
    # Exception handlers
    # -----------------------------------------------------------------

    @staticmethod
    def _handle_app_exception(exc: AppException) -> JSONResponse:
        """Convert an ``AppException`` into a structured JSON response.

        Args:
            exc: The application exception.

        Returns:
            A ``JSONResponse`` with the appropriate status code.
        """
        correlation_id = get_correlation_id()

        logger.warning(
            "app_exception",
            error_code=exc.error_code,
            message=exc.message,
            status_code=exc.status_code,
            correlation_id=correlation_id,
        )

        return JSONResponse(
            status_code=exc.status_code,
            content={
                "success": False,
                "message": exc.message,
                "data": None,
                "errors": [
                    {
                        "code": exc.error_code,
                        "detail": exc.message,
                        "correlation_id": correlation_id,
                        **({"fields": exc.details} if exc.details else {}),
                    }
                ],
            },
        )

    @staticmethod
    def _handle_validation_error(exc: RequestValidationError) -> JSONResponse:
        """Format a Pydantic / FastAPI validation error as ``ApiResponse``.

        Args:
            exc: The request validation error.

        Returns:
            A ``JSONResponse`` with status 422 and per-field error details.
        """
        correlation_id = get_correlation_id()

        field_errors: list[dict[str, Any]] = []
        for err in exc.errors():
            field_errors.append(
                {
                    "field": " -> ".join(str(loc) for loc in err.get("loc", [])),
                    "message": err.get("msg", "Validation error."),
                    "type": err.get("type", "value_error"),
                }
            )

        logger.warning(
            "validation_error",
            errors=field_errors,
            correlation_id=correlation_id,
        )

        return JSONResponse(
            status_code=422,
            content={
                "success": False,
                "message": "Validation failed.",
                "data": None,
                "errors": [
                    {
                        "code": "VALIDATION_ERROR",
                        "detail": "One or more fields failed validation.",
                        "correlation_id": correlation_id,
                        "fields": field_errors,
                    }
                ],
            },
        )

    @staticmethod
    def _handle_unexpected_error(exc: Exception) -> JSONResponse:
        """Log the full traceback and return a generic 500 error.

        Args:
            exc: The unhandled exception.

        Returns:
            A ``JSONResponse`` with status 500 and a safe error message.
        """
        correlation_id = get_correlation_id()

        logger.error(
            "unhandled_exception",
            error=str(exc),
            traceback=traceback.format_exc(),
            correlation_id=correlation_id,
        )

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "An unexpected error occurred.",
                "data": None,
                "errors": [
                    {
                        "code": "INTERNAL_ERROR",
                        "detail": "An unexpected error occurred. Please try again later.",
                        "correlation_id": correlation_id,
                    }
                ],
            },
        )
