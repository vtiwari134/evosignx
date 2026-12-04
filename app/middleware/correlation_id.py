"""
Evolex eSign — Correlation ID Middleware.

Ensures every request carries a unique correlation ID for distributed
tracing and log aggregation.  The ID is read from the incoming
``X-Correlation-ID`` header or generated as a UUID4 if absent, stored
in a ``ContextVar``, and echoed back in the response header.
"""

from __future__ import annotations

import uuid

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import Response

from app.core.logging import correlation_id_ctx


class CorrelationIdMiddleware(BaseHTTPMiddleware):
    """Inject and propagate a correlation ID on every request/response."""

    async def dispatch(
        self,
        request: Request,
        call_next: RequestResponseEndpoint,
    ) -> Response:
        """Process the request, setting and propagating the correlation ID.

        Args:
            request: The incoming HTTP request.
            call_next: The next middleware or route handler.

        Returns:
            The HTTP response with ``X-Correlation-ID`` header attached.
        """
        # Read from header or generate a new one
        correlation_id = request.headers.get(
            "X-Correlation-ID",
            str(uuid.uuid4()),
        )

        # Store in ContextVar for structured logging
        token = correlation_id_ctx.set(correlation_id)

        try:
            response = await call_next(request)
            response.headers["X-Correlation-ID"] = correlation_id
            return response
        finally:
            correlation_id_ctx.reset(token)
