"""Evolex eSign — API Health Check Tests."""

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_health_endpoint(client: AsyncClient):
    response = await client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["data"]["status"] == "healthy"


@pytest.mark.asyncio
async def test_liveness_endpoint(client: AsyncClient):
    response = await client.get("/api/v1/health/live")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "alive"


@pytest.mark.asyncio
async def test_login_invalid_credentials(client: AsyncClient):
    response = await client.post("/api/v1/auth/login", json={
        "email": "nonexistent@test.com",
        "password": "WrongPass123!"
    })
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_unauthorized_access(client: AsyncClient):
    response = await client.get("/api/v1/users")
    assert response.status_code in (401, 403)


@pytest.mark.asyncio
async def test_password_validation():
    from app.security.password import validate_password_strength

    # Too short
    valid, errors = validate_password_strength("Ab1!")
    assert not valid
    assert any("8 characters" in e for e in errors)

    # No uppercase
    valid, errors = validate_password_strength("abcdefg1!")
    assert not valid

    # Valid
    valid, errors = validate_password_strength("StrongP@ss1")
    assert valid
    assert len(errors) == 0


@pytest.mark.asyncio
async def test_jwt_token_creation():
    from app.security.jwt_handler import create_token_pair, decode_token

    tokens = create_token_pair(user_id="test-user", org_id="test-org", email="test@test.com")
    assert "access_token" in tokens
    assert "refresh_token" in tokens
    assert tokens["token_type"] == "bearer"

    payload = decode_token(tokens["access_token"])
    assert payload["sub"] == "test-user"
    assert payload["org_id"] == "test-org"
    assert payload["type"] == "access"


@pytest.mark.asyncio
async def test_crypto_utils():
    from app.utils.crypto_utils import generate_secure_token, hash_token, generate_otp, hash_otp

    token = generate_secure_token()
    assert len(token) == 64  # 32 hex from UUID + 32 hex from token_hex

    token_hash = hash_token(token)
    assert len(token_hash) == 64  # SHA-256

    otp = generate_otp()
    assert len(otp) == 6
    assert otp.isdigit()

    otp_hash = hash_otp(otp)
    assert len(otp_hash) == 64


@pytest.mark.asyncio
async def test_datetime_utils():
    from app.utils.datetime_utils import utc_now, is_expired, add_minutes

    now = utc_now()
    assert now.tzinfo is not None

    past = add_minutes(now, -5)
    assert is_expired(past)

    future = add_minutes(now, 5)
    assert not is_expired(future)
