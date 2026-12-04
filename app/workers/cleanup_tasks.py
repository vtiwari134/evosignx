"""Evolex eSign — Cleanup Celery Tasks."""

import asyncio
from app.workers.celery_app import celery_app
from app.core.database import get_db_context
from app.core.logging import get_logger

logger = get_logger(__name__)


@celery_app.task
def cleanup_expired_tokens_task():
    """Delete expired tokens from the database."""
    asyncio.run(_cleanup_tokens())


async def _cleanup_tokens():
    from app.services.services import TokenService
    async with get_db_context() as db:
        service = TokenService(db)
        count = await service.cleanup_expired()
        logger.info("expired_tokens_cleaned", count=count)


@celery_app.task
def cleanup_expired_sessions_task():
    """Revoke expired user sessions."""
    asyncio.run(_cleanup_sessions())


async def _cleanup_sessions():
    from sqlalchemy import update
    from app.models.user import Session
    from app.utils.datetime_utils import utc_now
    async with get_db_context() as db:
        stmt = update(Session).where(
            Session.expires_at < utc_now(),
            Session.is_active == True,  # noqa: E712
        ).values(is_active=False, revoked_at=utc_now())
        result = await db.execute(stmt)
        logger.info("expired_sessions_revoked", count=result.rowcount or 0)
