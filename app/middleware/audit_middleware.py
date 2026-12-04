"""
Evolex eSign — Audit Middleware.

Logs details of every *write* request (POST, PUT, PATCH, DELETE)
including method, path, response status, duration, authenticated user,
and correlation ID.  Health-check and documentation endpoints are
excluded.
"""

from __future__ import annotations

import time

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import Response

from app.core.logging import get_correlation_id, get_logger

logger = get_logger(__name__)

# HTTP methods that constitute "write" operations
_WRITE_METHODS: frozenset[str] = frozenset({"POST", "PUT", "PATCH", "DELETE"})

# Paths excluded from auditing
_EXCLUDED_PREFIXES: tuple[str, ...] = (
    "/health",
    "/healthz",
    "/readyz",
    "/livez",
    "/docs",
    "/redoc",
    "/openapi.json",
)


class AuditMiddleware(BaseHTTPMiddleware):
    """Log write operations for audit trail purposes."""

    async def dispatch(
        self,
        request: Request,
        call_next: RequestResponseEndpoint,
    ) -> Response:
        """Audit write requests by logging method, path, duration, etc.

        Args:
            request: The incoming HTTP request.
            call_next: The next middleware or route handler.

        Returns:
            The upstream HTTP response (unmodified).
        """
        # Only audit write operations
        if request.method not in _WRITE_METHODS:
            return await call_next(request)

        # Skip excluded paths
        if request.url.path.startswith(_EXCLUDED_PREFIXES):
            return await call_next(request)

        start_time = time.perf_counter()
        response = await call_next(request)
        duration_ms = round((time.perf_counter() - start_time) * 1000, 2)

        # Attempt to extract user_id from request state (set by auth deps)
        user_id = getattr(request.state, "user_id", None)

        logger.info(
            "audit_log",
            method=request.method,
            path=request.url.path,
            status_code=response.status_code,
            duration_ms=duration_ms,
            user_id=str(user_id) if user_id else None,
            client_ip=request.client.host if request.client else "unknown",
            correlation_id=get_correlation_id(),
        )

        return response
