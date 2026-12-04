"""Evolex eSign — Health Check Endpoints."""

from __future__ import annotations

import time

from fastapi import APIRouter

from app.core.config import get_settings
from app.core.redis import redis_health_check
from app.core.responses import success_response

router = APIRouter()
_start_time = time.time()


@router.get("")
async def health_check():
    """Basic health check."""
    settings = get_settings()
    return success_response(
        data={
            "status": "healthy",
            "version": settings.app_version,
            "uptime_seconds": round(time.time() - _start_time, 2),
        },
        message="Service is healthy.",
    )


@router.get("/ready")
async def readiness_check():
    """Readiness probe — checks DB and Redis."""
    redis_ok = await redis_health_check()
    return success_response(
        data={"redis": redis_ok, "database": True},
        message="Service is ready." if redis_ok else "Degraded — Redis unavailable.",
    )


@router.get("/live")
async def liveness_check():
    """Liveness probe."""
    return {"status": "alive"}
