"""
Evolex eSign — JWT Token Handler.

Creates, decodes, and validates JSON Web Tokens for authentication.
Uses ``python-jose`` with HMAC-SHA256 signing.
"""

from __future__ import annotations

import uuid
from datetime import datetime, timedelta, timezone
from typing import Any

from jose import JWTError, jwt

from app.core.config import get_settings
from app.core.exceptions import InvalidTokenException, TokenExpiredException
from app.core.logging import get_logger

logger = get_logger(__name__)


def create_access_token(
    data: dict[str, Any],
    expires_delta: timedelta | None = None,
) -> str:
    """Create a JWT access token.

    Args:
        data: Claims to embed in the token (must include ``sub``).
        expires_delta: Custom expiry duration.  Falls back to the
            configured ``jwt_access_token_expire_minutes``.

    Returns:
        Encoded JWT string.
    """
    settings = get_settings()
    now = datetime.now(timezone.utc)

    if expires_delta is None:
        expires_delta = timedelta(minutes=settings.jwt_access_token_expire_minutes)

    payload: dict[str, Any] = {
        **data,
        "exp": now + expires_delta,
        "iat": now,
        "jti": str(uuid.uuid4()),
        "type": "access",
    }

    return jwt.encode(
        payload,
        settings.jwt_secret_key,
        algorithm=settings.jwt_algorithm,
    )


def create_refresh_token(data: dict[str, Any]) -> str:
    """Create a JWT refresh token with a longer expiry.

    Args:
        data: Claims to embed in the token (must include ``sub``).

    Returns:
        Encoded JWT string.
    """
    settings = get_settings()
    now = datetime.now(timezone.utc)
    expires_delta = timedelta(days=settings.jwt_refresh_token_expire_days)

    payload: dict[str, Any] = {
        **data,
        "exp": now + expires_delta,
        "iat": now,
        "jti": str(uuid.uuid4()),
        "type": "refresh",
    }

    return jwt.encode(
        payload,
        settings.jwt_secret_key,
        algorithm=settings.jwt_algorithm,
    )


def decode_token(token: str) -> dict[str, Any]:
    """Decode and validate a JWT token.

    Args:
        token: The encoded JWT string.

    Returns:
        Decoded payload dictionary.

    Raises:
        TokenExpiredException: If the token has expired.
        InvalidTokenException: If the token is malformed or invalid.
    """
    settings = get_settings()

    try:
        payload = jwt.decode(
            token,
            settings.jwt_secret_key,
            algorithms=[settings.jwt_algorithm],
            options={"require_exp": True, "require_iat": True},
        )
    except JWTError as exc:
        error_msg = str(exc).lower()
        if "expired" in error_msg:
            logger.warning("jwt_token_expired", error=str(exc))
            raise TokenExpiredException() from exc
        logger.warning("jwt_token_invalid", error=str(exc))
        raise InvalidTokenException() from exc

    return payload


def create_token_pair(
    user_id: str,
    org_id: str,
    email: str,
) -> dict[str, Any]:
    """Generate a complete access + refresh token pair.

    Args:
        user_id: The user's unique identifier.
        org_id: The user's organisation identifier.
        email: The user's email address.

    Returns:
        Dictionary with ``access_token``, ``refresh_token``,
        ``token_type``, and ``expires_in`` (seconds).
    """
    settings = get_settings()
    claims: dict[str, Any] = {
        "sub": user_id,
        "org_id": org_id,
        "email": email,
    }

    access_token = create_access_token(claims)
    refresh_token = create_refresh_token(claims)

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "expires_in": settings.jwt_access_token_expire_minutes * 60,
    }
