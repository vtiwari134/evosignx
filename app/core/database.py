"""
Evolex eSign — Async Database Engine & Session Factory.

Implements schema-per-tenant multi-tenancy by executing
``SET search_path`` on each connection checkout.
"""

from __future__ import annotations

import contextlib
from collections.abc import AsyncGenerator
from typing import Any
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy import event, text
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

# ---------------------------------------------------------------------------
# Engine & session factory (module-level singletons, initialised lazily)
# ---------------------------------------------------------------------------
_engine: AsyncEngine | None = None
_session_factory: async_sessionmaker[AsyncSession] | None = None


def get_engine() -> AsyncEngine:
    """Return the global async engine, creating it on first call."""
    global _engine
    if _engine is None:
        settings = get_settings()
        database_url = settings.database_url
        # Supabase pooler URLs commonly include ``pgbouncer=true``.  That is
        # a libpq option and asyncpg rejects it as an unknown connect keyword.
        # Preserve all other query parameters while removing only this option.
        parts = urlsplit(database_url)
        if parts.query and parts.scheme.startswith("postgresql+asyncpg"):
            query = [(key, value) for key, value in parse_qsl(parts.query) if key != "pgbouncer"]
            database_url = urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))
        # _engine = create_async_engine(
        #     database_url,
        #     echo=settings.db_echo,
        #     pool_size=settings.db_pool_size,
        #     max_overflow=settings.db_max_overflow,
        #     pool_pre_ping=True,
        #     pool_recycle=3600,
        #     future=True,
        # )
        
        _engine = create_async_engine(
            database_url,
            echo=settings.db_echo,
            pool_size=settings.db_pool_size,
            max_overflow=settings.db_max_overflow,
            pool_pre_ping=True,
            pool_recycle=3600,
            future=True,
            connect_args={
                "prepared_statement_cache_size": 0,
                "statement_cache_size": 0, 
            },
        )
    return _engine


def get_session_factory() -> async_sessionmaker[AsyncSession]:
    """Return the global async session factory."""
    global _session_factory
    if _session_factory is None:
        _session_factory = async_sessionmaker(
            bind=get_engine(),
            class_=AsyncSession,
            expire_on_commit=False,
            autoflush=False,
        )
    return _session_factory


# ---------------------------------------------------------------------------
# Schema-per-tenant helpers
# ---------------------------------------------------------------------------

async def set_tenant_schema(session: AsyncSession, schema_name: str | None) -> None:
    """Switch the connection's ``search_path`` to the given tenant schema."""
    if not schema_name:
        return  # Nothing to switch
    # Guard against SQL injection – schema names must be simple identifiers.
    if not schema_name.isidentifier():
        raise ValueError(f"Invalid schema name: {schema_name!r}")
    await session.execute(text(f'SET search_path TO "{schema_name}", public'))


async def create_tenant_schema(session: AsyncSession, schema_name: str | None) -> None:
    """Create a new PostgreSQL schema for a tenant (idempotent)."""
    if not schema_name:
        return
    if not schema_name.isidentifier():
        raise ValueError(f"Invalid schema name: {schema_name!r}")
    await session.execute(text(f'CREATE SCHEMA IF NOT EXISTS "{schema_name}"'))


async def drop_tenant_schema(session: AsyncSession, schema_name: str) -> None:
    """Drop a tenant schema (use with caution)."""
    if not schema_name.isidentifier():
        raise ValueError(f"Invalid schema name: {schema_name!r}")
    await session.execute(text(f'DROP SCHEMA IF EXISTS "{schema_name}" CASCADE'))


# ---------------------------------------------------------------------------
# Dependency – async session generator
# ---------------------------------------------------------------------------

async def get_db(
    schema: str | None = None,
) -> AsyncGenerator[AsyncSession, None]:
    """
    FastAPI dependency that yields an ``AsyncSession``.

    If *schema* is provided the session's ``search_path`` is switched to the
    tenant schema before yielding.  Otherwise, the default schema from
    ``db_default_schema`` is used (typically ``esign``).
    """
    factory = get_session_factory()
    settings = get_settings()
    async with factory() as session:
        try:
            target_schema = schema or settings.db_default_schema
            if target_schema and target_schema != "public":
                await set_tenant_schema(session, target_schema)
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


@contextlib.asynccontextmanager
async def get_db_context(
    schema: str | None = None,
) -> AsyncGenerator[AsyncSession, None]:
    """
    Context-manager variant for use outside of FastAPI dependency injection
    (e.g. Celery workers, scripts).
    """
    factory = get_session_factory()
    settings = get_settings()
    async with factory() as session:
        try:
            target_schema = schema or settings.db_default_schema
            if target_schema and target_schema != "public":
                await set_tenant_schema(session, target_schema)
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


# ---------------------------------------------------------------------------
# Lifecycle helpers
# ---------------------------------------------------------------------------

# Aliases for use in scripts/seeds
async_engine = property(lambda self: get_engine())  # noqa – for backwards compat

# Convenience alias for seed script
async_engine = get_engine  # callable alias
async_session_factory = get_session_factory  # callable alias


async def dispose_engine() -> None:
    """Dispose the engine connection pool (call on shutdown)."""
    global _engine, _session_factory
    if _engine is not None:
        await _engine.dispose()
        _engine = None
        _session_factory = None
