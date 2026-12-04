"""Evolex eSign — Cryptographic Utilities."""

from __future__ import annotations

import hashlib
import hmac
import secrets
import uuid


def generate_secure_token() -> str:
    """Generate a cryptographically secure UUID4 hex token."""
    return uuid.uuid4().hex + secrets.token_hex(16)


def hash_token(token: str) -> str:
    """SHA-256 hash a token for storage."""
    return hashlib.sha256(token.encode()).hexdigest()


def generate_otp(length: int = 6) -> str:
    """Generate a secure random numeric OTP."""
    return "".join([str(secrets.randbelow(10)) for _ in range(length)])


def hash_otp(otp: str) -> str:
    """SHA-256 hash an OTP for storage."""
    return hashlib.sha256(otp.encode()).hexdigest()


def constant_time_compare(a: str, b: str) -> bool:
    """Constant-time string comparison to prevent timing attacks."""
    return hmac.compare_digest(a.encode(), b.encode())
