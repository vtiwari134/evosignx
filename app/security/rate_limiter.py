"""
Evolex eSign — Redis-Based Rate Limiter.

Implements a fixed-window rate limiter backed by Redis.  Each unique key
(typically the client IP) is tracked with an atomic ``INCR`` + ``EXPIRE``
pattern.
"""

from __future__ import annotations

import time

from app.core.config import get_settings
from app.core.exceptions import RateLimitException
from app.core.logging import get_logger
from app.core.redis import get_redis

logger = get_logger(__name__)


class RateLimiter:
    """Fixed-window rate limiter backed by Redis.

    Args:
        max_requests: Maximum number of requests allowed in the window.
        window_seconds: Length of the rate-limiting window in seconds.
    """

    def __init__(
        self,
        max_requests: int = 60,
        window_seconds: int = 60,
    ) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds

    async def check(self, key: str) -> tuple[bool, int, int]:
        """Check whether a request for *key* is allowed.

        Uses Redis ``INCR`` + ``EXPIRE`` for an atomic counter per window.

        Args:
            key: A unique identifier for the rate-limit bucket (e.g.
                ``"rate:192.168.1.1"``).

        Returns:
            A tuple of ``(allowed, remaining, reset_time)`` where
            *allowed* indicates whether the request should proceed,
            *remaining* is the number of requests left in the window,
            and *reset_time* is the Unix timestamp when the window resets.
        """
        redis = await get_redis()
        redis_key = f"rate_limit:{key}"

        current_count = await redis.incr(redis_key)

        if current_count == 1:
            # First request in the window — set expiry
            await redis.expire(redis_key, self.window_seconds)

        ttl = await redis.ttl(redis_key)
        reset_time = int(time.time()) + max(ttl, 0)
        remaining = max(self.max_requests - current_count, 0)
        allowed = current_count <= self.max_requests

        return allowed, remaining, reset_time


async def check_rate_limit(
    key: str,
    max_requests: int | None = None,
    window: int = 60,
) -> None:
    """Convenience function that raises on limit breach.

    Args:
        key: The rate-limit bucket identifier.
        max_requests: Override for the maximum requests.  Defaults to the
            configured ``rate_limit_per_minute``.
        window: Window size in seconds.

    Raises:
        RateLimitException: If the caller has exceeded the limit.
    """
    if max_requests is None:
        settings = get_settings()
        max_requests = settings.rate_limit_per_minute

    limiter = RateLimiter(max_requests=max_requests, window_seconds=window)
    allowed, remaining, reset_time = await limiter.check(key)

    if not allowed:
        logger.warning(
            "rate_limit_exceeded",
            key=key,
            max_requests=max_requests,
            window=window,
        )
        raise RateLimitException(
            message="Too many requests. Please try again later.",
            details={
                "retry_after": reset_time - int(time.time()),
                "limit": max_requests,
            },
        )
