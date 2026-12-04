"""
Evolex eSign — RBAC Permission Checking.

Provides callable FastAPI dependencies for role-based access control.
Each checker inspects the current user's roles and permissions and
raises ``ForbiddenException`` when access is denied.
"""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from fastapi import Depends

from app.core.exceptions import ForbiddenException
from app.core.logging import get_logger

if TYPE_CHECKING:
    pass  # forward-ref only; avoid circular imports

logger = get_logger(__name__)


def _collect_user_permissions(user: Any) -> set[str]:
    """Extract a flat set of permission codes from a user's roles.

    Assumes ``user.roles`` is an iterable of role objects, each having a
    ``permissions`` iterable of permission objects with a ``code`` attribute.
    """
    permissions: set[str] = set()
    for role in getattr(user, "roles", []):
        for perm in getattr(role, "permissions", []):
            permissions.add(perm.code)
    return permissions


def _collect_user_role_codes(user: Any) -> set[str]:
    """Extract a flat set of role codes from a user's roles."""
    return {role.code for role in getattr(user, "roles", [])}


# ---------------------------------------------------------------------------
# Permission checker — require ALL listed permissions
# ---------------------------------------------------------------------------

class PermissionChecker:
    """Callable FastAPI dependency that verifies a user holds **all**
    required permissions.

    Usage::

        @router.get("/admin", dependencies=[Depends(require_permissions("admin.read", "admin.write"))])
        async def admin_view(): ...
    """

    def __init__(self, required_permissions: list[str]) -> None:
        self.required_permissions = required_permissions

    async def __call__(
        self,
        current_user: Any = Depends(lambda: _deferred_get_current_user()),
    ) -> Any:
        """Check that the current user has every required permission.

        Args:
            current_user: The authenticated user injected by FastAPI DI.

        Returns:
            The current user if authorised.

        Raises:
            ForbiddenException: If any required permission is missing.
        """
        # Superusers bypass permission checks
        if getattr(current_user, "is_superuser", False):
            return current_user

        user_permissions = _collect_user_permissions(current_user)
        missing = set(self.required_permissions) - user_permissions

        if missing:
            logger.warning(
                "permission_denied",
                user_id=str(current_user.id),
                missing_permissions=list(missing),
            )
            raise ForbiddenException(
                message=f"Missing required permissions: {', '.join(sorted(missing))}",
            )

        return current_user


# ---------------------------------------------------------------------------
# Permission checker — require ANY of the listed permissions
# ---------------------------------------------------------------------------

class AnyPermissionChecker:
    """Callable FastAPI dependency that verifies a user holds **at least one**
    of the listed permissions."""

    def __init__(self, required_permissions: list[str]) -> None:
        self.required_permissions = required_permissions

    async def __call__(
        self,
        current_user: Any = Depends(lambda: _deferred_get_current_user()),
    ) -> Any:
        """Check that the current user has at least one required permission.

        Args:
            current_user: The authenticated user injected by FastAPI DI.

        Returns:
            The current user if authorised.

        Raises:
            ForbiddenException: If none of the required permissions are present.
        """
        if getattr(current_user, "is_superuser", False):
            return current_user

        user_permissions = _collect_user_permissions(current_user)

        if not user_permissions.intersection(self.required_permissions):
            logger.warning(
                "permission_denied",
                user_id=str(current_user.id),
                required_any_of=self.required_permissions,
            )
            raise ForbiddenException(
                message="You do not have any of the required permissions.",
            )

        return current_user


# ---------------------------------------------------------------------------
# Role checker — require ANY of the listed roles
# ---------------------------------------------------------------------------

class RoleChecker:
    """Callable FastAPI dependency that verifies a user has **at least one**
    of the listed role codes."""

    def __init__(self, required_roles: list[str]) -> None:
        self.required_roles = required_roles

    async def __call__(
        self,
        current_user: Any = Depends(lambda: _deferred_get_current_user()),
    ) -> Any:
        """Check that the current user has at least one required role.

        Args:
            current_user: The authenticated user injected by FastAPI DI.

        Returns:
            The current user if authorised.

        Raises:
            ForbiddenException: If the user does not hold any required role.
        """
        if getattr(current_user, "is_superuser", False):
            return current_user

        user_roles = _collect_user_role_codes(current_user)

        if not user_roles.intersection(self.required_roles):
            logger.warning(
                "role_denied",
                user_id=str(current_user.id),
                required_any_of=self.required_roles,
            )
            raise ForbiddenException(
                message="You do not have the required role for this action.",
            )

        return current_user


# ---------------------------------------------------------------------------
# Factory helpers
# ---------------------------------------------------------------------------

def require_permissions(*permissions: str) -> PermissionChecker:
    """Factory: require the current user to have **all** listed permissions.

    Args:
        *permissions: Permission code strings (e.g. ``"documents.create"``).

    Returns:
        A ``PermissionChecker`` instance usable as a FastAPI dependency.
    """
    return PermissionChecker(required_permissions=list(permissions))


def require_any_permission(*permissions: str) -> AnyPermissionChecker:
    """Factory: require the current user to have **any** of the listed permissions.

    Args:
        *permissions: Permission code strings.

    Returns:
        An ``AnyPermissionChecker`` instance usable as a FastAPI dependency.
    """
    return AnyPermissionChecker(required_permissions=list(permissions))


def require_role(*roles: str) -> RoleChecker:
    """Factory: require the current user to hold **any** of the listed roles.

    Args:
        *roles: Role code strings (e.g. ``"admin"``, ``"viewer"``).

    Returns:
        A ``RoleChecker`` instance usable as a FastAPI dependency.
    """
    return RoleChecker(required_roles=list(roles))


# ---------------------------------------------------------------------------
# Deferred import helper to avoid circular dependencies
# ---------------------------------------------------------------------------

def _deferred_get_current_user():  # noqa: ANN202
    """Late-import ``get_current_user`` to break circular imports between
    ``permissions`` and ``dependencies.auth``."""
    from app.dependencies.auth import get_current_user
    return Depends(get_current_user)
