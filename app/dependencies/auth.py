"""
Evolex eSign — Authentication Dependencies.

FastAPI dependencies for extracting and validating the current user from
a JWT bearer token.  Supports required auth, optional auth, active-user
checks, and superuser guards.
"""

from __future__ import annotations

from typing import TYPE_CHECKING

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.core.exceptions import UnauthorizedException
from app.core.logging import get_logger
from app.security.jwt_handler import decode_token

if TYPE_CHECKING:
    from app.models.user import User  # noqa: F401

logger = get_logger(__name__)

# ---------------------------------------------------------------------------
# OAuth2 scheme (points to the login endpoint)
# ---------------------------------------------------------------------------
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")


async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db),
) -> "User":
    """Decode the JWT and load the authenticated user from the database.

    The user's roles and permissions are eagerly loaded so that
    downstream permission checkers can inspect them without additional
    queries.  The session's search_path is also switched to the user's
    tenant schema.

    Args:
        token: The JWT bearer token extracted by ``OAuth2PasswordBearer``.
        db: The async database session.

    Returns:
        The authenticated ``User`` model instance.

    Raises:
        UnauthorizedException: If the token is invalid, the user is not
            found, or the user account is inactive/locked.
    """
    payload = decode_token(token)
    user_id: str | None = payload.get("sub")

    if user_id is None:
        raise UnauthorizedException(message="Token payload missing subject.")

    # Late import to avoid circular dependencies with models
    from app.models.role import Role, RolePermission  # noqa: WPS433
    from app.models.user import User, UserRole  # noqa: WPS433

    stmt = (
        select(User)
        .options(
            # Dependencies inspect roles after this query has completed.  Load
            # the whole access-control graph here so that doing so never
            # triggers unsupported lazy I/O from an async request handler.
            selectinload(User.user_roles)
            .selectinload(UserRole.role)
            .selectinload(Role.role_permissions)
            .selectinload(RolePermission.permission),
            selectinload(User.organization),
        )
        .where(User.id == user_id)
    )
    result = await db.execute(stmt)
    user: User | None = result.scalar_one_or_none()

    if user is None:
        logger.warning("auth_user_not_found", user_id=user_id)
        raise UnauthorizedException(message="User not found.")

    if not user.is_active:
        logger.warning("auth_user_inactive", user_id=str(user.id))
        raise UnauthorizedException(message="User account is inactive.")

    if getattr(user, "is_locked", False):
        logger.warning("auth_user_locked", user_id=str(user.id))
        raise UnauthorizedException(message="User account is locked.")



    return user


async def get_current_active_user(
    current_user: "User" = Depends(get_current_user),
) -> "User":
    """Ensure the current user is active.

    This is a stricter variant of ``get_current_user`` that re-checks
    the ``is_active`` flag (belt-and-suspenders).

    Args:
        current_user: The user returned by ``get_current_user``.

    Returns:
        The active ``User`` instance.

    Raises:
        UnauthorizedException: If the user is not active.
    """
    if not current_user.is_active:
        raise UnauthorizedException(message="User account is inactive.")
    return current_user


async def get_current_superuser(
    current_user: "User" = Depends(get_current_active_user),
) -> "User":
    """Ensure the current user is both active **and** a superuser.

    Args:
        current_user: The active user returned by
            ``get_current_active_user``.

    Returns:
        The superuser ``User`` instance.

    Raises:
        UnauthorizedException: If the user is not a superuser.
    """
    # Check if user has a system role (superuser equivalent)
    has_system_role = any(
        getattr(role, "is_system_role", False) or getattr(role, "is_system", False)
        for role in getattr(current_user, "roles", [])
    )
    if not has_system_role:
        raise UnauthorizedException(
            message="Superuser privileges are required.",
        )
    return current_user


async def get_optional_user(
    token: str | None = None,
    db: AsyncSession = Depends(get_db),
) -> "User | None":
    """Optionally authenticate a user from a bearer token.

    Unlike ``get_current_user``, this dependency does **not** raise when
    the token is missing or invalid — it simply returns ``None``.

    Args:
        token: An optional JWT bearer token.
        db: The async database session.

    Returns:
        The authenticated ``User`` if the token is valid, otherwise
        ``None``.
    """
    if not token:
        return None

    try:
        # Re-use the full authentication pipeline
        return await get_current_user(token=token, db=db)
    except Exception:
        return None
