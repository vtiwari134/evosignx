"""
Evolex eSign — Redis Connection Manager.

Provides an async Redis client for caching, OTP storage, and rate limiting.
"""

from __future__ import annotations

import redis.asyncio as aioredis

from app.core.config import get_settings

# ---------------------------------------------------------------------------
# Module-level singleton
# ---------------------------------------------------------------------------
_redis_client: aioredis.Redis | None = None


async def get_redis() -> aioredis.Redis:
    """Return the global async Redis client, creating it on first call."""
    global _redis_client
    if _redis_client is None:
        settings = get_settings()
        _redis_client = aioredis.from_url(
            settings.redis_url,
            decode_responses=True,
            max_connections=50,
            socket_connect_timeout=5,
            socket_keepalive=True,
            retry_on_timeout=True,
        )
    return _redis_client


async def close_redis() -> None:
    """Close the Redis connection pool (call on shutdown)."""
    global _redis_client
    if _redis_client is not None:
        await _redis_client.aclose()
        _redis_client = None


async def redis_health_check() -> bool:
    """Ping Redis to verify connectivity."""
    try:
        client = await get_redis()
        return await client.ping()
    except Exception:
        return False
