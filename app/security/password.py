"""
Evolex eSign — Password Hashing & Validation.

Uses ``bcrypt`` for secure password hashing. Includes a strength validator
that enforces minimum complexity rules.
"""

from __future__ import annotations

import re

import bcrypt

# ---------------------------------------------------------------------------
# bcrypt configuration
# ---------------------------------------------------------------------------
BCRYPT_MAX_PASSWORD_BYTES = 72


def _password_bytes(password: str) -> bytes:
    encoded = password.encode("utf-8")
    if len(encoded) > BCRYPT_MAX_PASSWORD_BYTES:
        raise ValueError("Password must be 72 bytes or fewer.")
    return encoded


def hash_password(password: str) -> str:
    """Hash a plaintext password using bcrypt.

    Args:
        password: The plaintext password to hash.

    Returns:
        The bcrypt hash string.
    """
    password_bytes = _password_bytes(password)
    return bcrypt.hashpw(password_bytes, bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plaintext password against a bcrypt hash.

    Args:
        plain_password: The candidate plaintext password.
        hashed_password: The stored bcrypt hash.

    Returns:
        ``True`` if the password matches, ``False`` otherwise.
    """
    try:
        return bcrypt.checkpw(_password_bytes(plain_password), hashed_password.encode("utf-8"))
    except ValueError:
        return False


def validate_password_strength(password: str) -> tuple[bool, list[str]]:
    """Check whether a password meets minimum complexity requirements.

    Rules:
        - At least 8 characters long
        - Contains at least one uppercase letter
        - Contains at least one lowercase letter
        - Contains at least one digit
        - Contains at least one special character

    Args:
        password: The password string to validate.

    Returns:
        A tuple of ``(is_valid, error_messages)`` where *is_valid* is
        ``True`` when all rules pass and *error_messages* lists any
        violations.
    """
    errors: list[str] = []

    if len(password) < 8:
        errors.append("Password must be at least 8 characters long.")

    try:
        _password_bytes(password)
    except ValueError:
        errors.append("Password must be 72 bytes or fewer.")

    if not re.search(r"[A-Z]", password):
        errors.append("Password must contain at least one uppercase letter.")

    if not re.search(r"[a-z]", password):
        errors.append("Password must contain at least one lowercase letter.")

    if not re.search(r"\d", password):
        errors.append("Password must contain at least one digit.")

    if not re.search(r"[!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>/?`~]", password):
        errors.append("Password must contain at least one special character.")

    return (len(errors) == 0, errors)
