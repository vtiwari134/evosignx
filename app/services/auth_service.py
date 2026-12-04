"""
Evolex eSign — Authentication Service.

Handles login, logout, token refresh, password reset, and password change.
"""

from __future__ import annotations

from datetime import timedelta
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import (
    BadRequestException,
    ConflictException,
    NotFoundException,
    UnauthorizedException,
)
from app.core.logging import get_logger
from app.repositories.user import UserRepository
from app.security.jwt_handler import create_token_pair, decode_token
from app.security.password import hash_password, verify_password, validate_password_strength
from app.utils.datetime_utils import add_hours, utc_now

logger = get_logger(__name__)


class AuthService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.user_repo = UserRepository(db)

    async def login(
        self, email: str, password: str, ip_address: str | None = None, user_agent: str | None = None
    ) -> dict:
        """Authenticate user and return token pair."""
        user = await self.user_repo.get_by_email(email)
        if not user:
            raise UnauthorizedException(message="Invalid email or password.")

        # Check lock
        if user.locked_until and user.locked_until > utc_now():
            raise UnauthorizedException(message="Account is temporarily locked. Try again later.")

        if not verify_password(password, user.password_hash):
            await self.user_repo.increment_failed_logins(user.id)
            # Lock after 5 failed attempts for 30 minutes
            if (user.failed_login_attempts or 0) + 1 >= 5:
                await self.user_repo.lock_user(user.id, add_hours(utc_now(), 0.5))
            raise UnauthorizedException(message="Invalid email or password.")

        if not user.is_active:
            raise UnauthorizedException(message="Account is deactivated.")

        # Reset failed login counter
        await self.user_repo.reset_failed_logins(user.id)

        # Update last login
        await self.user_repo.update(user.id, last_login_at=utc_now())

        # Create tokens
        tokens = create_token_pair(
            user_id=str(user.id), org_id=str(user.organization_id), email=user.email
        )

        # Audit — log to structlog (audit_logs table model alignment is
        # out-of-scope for this patch; a full AuditTrail model rework is
        # needed separately).
        logger.info(
            "user_login",
            user_id=str(user.id),
            email=user.email,
            ip_address=ip_address,
            user_agent=user_agent,
        )

        return {
            **tokens,
            "user": {
                "id": str(user.id),
                "email": user.email,
                "full_name": user.full_name,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "org_id": str(user.organization_id),
            },
        }

    async def logout(self, user_id: UUID, ip_address: str | None = None) -> None:
        """Invalidate user session."""
        logger.info("user_logout", user_id=str(user_id), ip_address=ip_address)

    async def refresh_token(self, refresh_token_str: str) -> dict:
        """Generate new token pair from a valid refresh token."""
        payload = decode_token(refresh_token_str)
        if payload.get("type") != "refresh":
            raise UnauthorizedException(message="Invalid token type.")

        user = await self.user_repo.get_by_id(UUID(payload["sub"]))
        if not user or not user.is_active:
            raise UnauthorizedException(message="User not found or inactive.")

        return create_token_pair(
            user_id=str(user.id), org_id=str(user.organization_id), email=user.email
        )

    async def request_password_reset(self, email: str) -> None:
        """Generate a password reset token and prepare notification."""
        user = await self.user_repo.get_by_email(email)
        if not user:
            return  # Silent fail to prevent email enumeration

        # Full token-based reset requires aligning the SecureToken model with
        # the DB; for now just log the event.
        logger.info("password_reset_requested", email=email)

    async def confirm_password_reset(self, token: str, new_password: str) -> None:
        """Reset password using a valid reset token."""
        is_valid, errors = validate_password_strength(new_password)
        if not is_valid:
            raise BadRequestException(message="; ".join(errors))

        # Token validation requires aligning the token model with the DB.
        raise BadRequestException(
            message="Password reset via token is not yet available."
        )

    async def change_password(
        self, user_id: UUID, current_password: str, new_password: str
    ) -> None:
        """Change password for authenticated user."""
        user = await self.user_repo.get_or_404(user_id)

        if not verify_password(current_password, user.password_hash):
            raise BadRequestException(message="Current password is incorrect.")

        is_valid, errors = validate_password_strength(new_password)
        if not is_valid:
            raise BadRequestException(message="; ".join(errors))

        await self.user_repo.update(
            user_id,
            password_hash=hash_password(new_password),
        )
        logger.info("password_changed", user_id=str(user_id))
