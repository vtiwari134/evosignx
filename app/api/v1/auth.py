"""Evolex eSign — Authentication Routes."""

from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.responses import success_response
from app.dependencies.auth import get_current_active_user
from app.models.user import User
from app.schemas.auth import (
    ChangePasswordRequest,
    LoginRequest,
    PasswordResetConfirm,
    PasswordResetRequest,
    RefreshTokenRequest,
)
from app.services.auth_service import AuthService

router = APIRouter()


@router.post("/login")
async def login(body: LoginRequest, request: Request, db: AsyncSession = Depends(get_db)):
    service = AuthService(db)
    #print(f"{body}")
    print(f"Body data: {body}")
    email=body.email,
    #password=body.password,
    print(f"email :: {email}")
    #print(f"email :: {email}")
    #print(f"password :: {password}")
    result = await service.login(
        email=body.email,
        password=body.password,
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent"),
    )
    return success_response(data=result, message="Login successful.")


@router.post("/logout")
async def logout(
    request: Request,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = AuthService(db)
    await service.logout(
        user_id=current_user.id,
        ip_address=request.client.host if request.client else None,
    )
    return success_response(message="Logged out successfully.")


@router.post("/refresh")
async def refresh_token(body: RefreshTokenRequest, db: AsyncSession = Depends(get_db)):
    service = AuthService(db)
    result = await service.refresh_token(body.refresh_token)
    return success_response(data=result, message="Token refreshed.")


@router.post("/password-reset/request")
async def request_password_reset(body: PasswordResetRequest, db: AsyncSession = Depends(get_db)):
    service = AuthService(db)
    await service.request_password_reset(body.email)
    return success_response(message="If the email exists, a reset link has been sent.")


@router.post("/password-reset/confirm")
async def confirm_password_reset(body: PasswordResetConfirm, db: AsyncSession = Depends(get_db)):
    service = AuthService(db)
    await service.confirm_password_reset(body.token, body.new_password)
    return success_response(message="Password has been reset successfully.")


@router.post("/change-password")
async def change_password(
    body: ChangePasswordRequest,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
):
    service = AuthService(db)
    await service.change_password(current_user.id, body.current_password, body.new_password)
    return success_response(message="Password changed successfully.")


@router.get("/me")
async def get_current_user_profile(current_user: User = Depends(get_current_active_user)):
    return success_response(data={
        "id": str(current_user.id),
        "email": current_user.email,
        "full_name": current_user.full_name,
        "first_name": current_user.first_name,
        "last_name": current_user.last_name,
        "org_id": str(current_user.organization_id),
        "is_active": current_user.is_active,
        "is_verified": current_user.is_email_verified,
        "status": current_user.status,
    })
