"""
Evolex eSign — Application Lifecycle Events.

Handles startup and shutdown hooks: database pool, Redis connection,
logging initialisation, storage directory creation, etc.
"""

from __future__ import annotations

from contextlib import asynccontextmanager
from collections.abc import AsyncGenerator
from typing import Any

from fastapi import FastAPI

from app.core.config import get_settings
from app.core.database import dispose_engine, get_engine
from app.core.logging import get_logger, setup_logging
from app.core.redis import close_redis, get_redis

logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """FastAPI lifespan context manager — runs on startup and shutdown."""
    # ---- STARTUP ---------------------------------------------------------
    setup_logging()
    settings = get_settings()
    logger.info(
        "application_starting",
        app_name=settings.app_name,
        version=settings.app_version,
        env=settings.app_env,
    )

    # Ensure storage directory exists
    settings.storage_path.mkdir(parents=True, exist_ok=True)

    # Warm up database connection pool
    engine = get_engine()
    logger.info("database_connected", url=settings.db_host)

    # Warm up Redis connection
    try:
        redis = await get_redis()
        pong = await redis.ping()
        logger.info("redis_connected", ping=pong)
    except Exception as exc:
        logger.warning("redis_connection_failed", error=str(exc))

    logger.info("application_started")

    yield

    # ---- SHUTDOWN --------------------------------------------------------
    logger.info("application_shutting_down")
    await close_redis()
    await dispose_engine()
    logger.info("application_stopped")
