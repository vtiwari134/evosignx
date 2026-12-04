"""
Evolex eSign — Database Dependencies.

FastAPI dependency functions for obtaining database sessions, including
a tenant-aware variant that automatically sets the PostgreSQL
``search_path`` based on the authenticated user's organisation.
"""

from __future__ import annotations

from collections.abc import AsyncGenerator
from typing import TYPE_CHECKING

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db, get_session_factory, set_tenant_schema

if TYPE_CHECKING:
    from app.models.user import User


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """Yield a plain database session (no tenant schema applied).

    This is a thin wrapper around the core ``get_db`` generator,
    provided for semantic clarity when callers explicitly need a
    schema-agnostic session.

    Yields:
        An ``AsyncSession`` that is committed on success and rolled back
        on error.
    """
    factory = get_session_factory()
    async with factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


async def get_tenant_db(
    current_user: "User" = Depends(lambda: _deferred_get_current_user()),
) -> AsyncGenerator[AsyncSession, None]:
    """Yield a database session scoped to the authenticated user's tenant.

    The session's ``search_path`` is set to the tenant's PostgreSQL
    schema before yielding, ensuring all queries target the correct
    tenant data.

    Args:
        current_user: The authenticated user (injected via DI).

    Yields:
        A tenant-scoped ``AsyncSession``.
    """
    schema_name: str | None = None
    if current_user.organization and hasattr(current_user.organization, "schema_name"):
        schema_name = current_user.organization.schema_name

    factory = get_session_factory()
    async with factory() as session:
        try:
            if schema_name:
                await set_tenant_schema(session, schema_name)
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


# ---------------------------------------------------------------------------
# Deferred import helper to avoid circular dependencies
# ---------------------------------------------------------------------------

def _deferred_get_current_user():  # noqa: ANN202
    """Late-import ``get_current_user`` to break circular imports."""
    from app.dependencies.auth import get_current_user
    return Depends(get_current_user)
