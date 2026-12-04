"""
Evolex eSign — Rate Limit Middleware.

Enforces per-IP request rate limits using the Redis-backed
``RateLimiter``.  Returns a ``429 Too Many Requests`` response with a
``Retry-After`` header when the limit is exceeded.
"""

from __future__ import annotations

import time

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import JSONResponse, Response

from app.core.config import get_settings
from app.core.logging import get_logger
from app.security.rate_limiter import RateLimiter

logger = get_logger(__name__)

# Paths exempt from rate limiting
_EXEMPT_PATHS: set[str] = {
    "/health",
    "/healthz",
    "/readyz",
    "/livez",
    "/docs",
    "/redoc",
    "/openapi.json",
}


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Per-IP rate limiting middleware backed by Redis."""

    async def dispatch(
        self,
        request: Request,
        call_next: RequestResponseEndpoint,
    ) -> Response:
        """Check the client's rate limit before forwarding the request.

        Args:
            request: The incoming HTTP request.
            call_next: The next middleware or route handler.

        Returns:
            The upstream response, or a 429 JSON error if the limit is
            exceeded.
        """
        # Skip exempt paths
        if request.url.path in _EXEMPT_PATHS:
            return await call_next(request)

        # Determine client IP (respect X-Forwarded-For behind a proxy)
        client_ip = self._get_client_ip(request)
        settings = get_settings()

        limiter = RateLimiter(
            max_requests=settings.rate_limit_per_minute,
            window_seconds=60,
        )

        try:
            allowed, remaining, reset_time = await limiter.check(client_ip)
        except Exception:
            # If Redis is down, fail open — don't block the request
            logger.warning("rate_limit_redis_unavailable", client_ip=client_ip)
            return await call_next(request)

        if not allowed:
            retry_after = max(reset_time - int(time.time()), 1)
            logger.warning(
                "rate_limit_exceeded",
                client_ip=client_ip,
                retry_after=retry_after,
            )
            return JSONResponse(
                status_code=429,
                content={
                    "success": False,
                    "message": "Too many requests. Please try again later.",
                    "data": None,
                    "errors": [],
                },
                headers={
                    "Retry-After": str(retry_after),
                    "X-RateLimit-Limit": str(settings.rate_limit_per_minute),
                    "X-RateLimit-Remaining": "0",
                    "X-RateLimit-Reset": str(reset_time),
                },
            )

        # Proceed and add rate-limit info headers
        response = await call_next(request)
        response.headers["X-RateLimit-Limit"] = str(settings.rate_limit_per_minute)
        response.headers["X-RateLimit-Remaining"] = str(remaining)
        response.headers["X-RateLimit-Reset"] = str(reset_time)
        return response

    @staticmethod
    def _get_client_ip(request: Request) -> str:
        """Extract the real client IP address from the request.

        Checks ``X-Forwarded-For`` first (for reverse proxy setups),
        then falls back to the direct client address.

        Args:
            request: The incoming HTTP request.

        Returns:
            Client IP address string.
        """
        forwarded_for = request.headers.get("X-Forwarded-For")
        if forwarded_for:
            # First IP in the chain is the original client
            return forwarded_for.split(",")[0].strip()

        if request.client:
            return request.client.host

        return "unknown"
