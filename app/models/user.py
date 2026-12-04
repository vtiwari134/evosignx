"""
Evolex eSign — User, UserRole and Session Models.
"""

from __future__ import annotations

import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, BaseModel

if TYPE_CHECKING:
    from app.models.organization import Organization
    from app.models.role import Role


class User(BaseModel):
    __tablename__ = "users"
    __table_args__ = {"schema": "esign"}

    organization_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.organizations.id"), nullable=False, index=True
    )
    employee_code: Mapped[str | None] = mapped_column(String(100), nullable=True)
    full_name: Mapped[str] = mapped_column(String(200), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    phone: Mapped[str | None] = mapped_column(String(20), nullable=True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, server_default="active")
    is_email_verified: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    mfa_enabled: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    mfa_secret_encrypted: Mapped[str | None] = mapped_column(String(500), nullable=True)
    profile_image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    last_login_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    failed_login_attempts: Mapped[int] = mapped_column(Integer, default=0, server_default="0")
    locked_until: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_by: Mapped[uuid.UUID | None] = mapped_column(UUID(as_uuid=True), nullable=True)

    # -- Relationships ---------------------------------------------------------
    organization: Mapped[Organization] = relationship("Organization", back_populates="users")
    user_roles: Mapped[list[UserRole]] = relationship(
        "UserRole", back_populates="user", lazy="selectin", cascade="all, delete-orphan"
    )

    # ---- Convenience properties for backward-compat --------------------------

    @property
    def is_active(self) -> bool:
        return self.status == "active"

    @property
    def first_name(self) -> str:
        parts = (self.full_name or "").split(None, 1)
        return parts[0] if parts else ""

    @property
    def last_name(self) -> str:
        parts = (self.full_name or "").split(None, 1)
        return parts[1] if len(parts) > 1 else ""

    @property
    def org_id(self) -> uuid.UUID:
        """Alias kept for backward compatibility."""
        return self.organization_id

    @property
    def is_verified(self) -> bool:
        """Alias kept for backward compatibility."""
        return self.is_email_verified

    @property
    def roles(self) -> list[Role]:
        return [ur.role for ur in self.user_roles if ur.role]

    @property
    def permission_codes(self) -> set[str]:
        codes: set[str] = set()
        for role in self.roles:
            for perm in role.permissions:
                codes.add(perm.code)
        return codes

    def __repr__(self) -> str:
        return f"<User(id={self.id}, email={self.email!r})>"


class UserRole(Base):
    """Junction table — composite PK, no surrogate ``id`` column."""
    __tablename__ = "user_roles"
    __table_args__ = {"schema": "esign"}

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.users.id", ondelete="CASCADE"),
        primary_key=True, nullable=False,
    )
    role_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.roles.id", ondelete="CASCADE"),
        primary_key=True, nullable=False,
    )
    assigned_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False,
    )
    assigned_by: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True), nullable=True,
    )

    # -- Relationships ---------------------------------------------------------
    user: Mapped[User] = relationship("User", back_populates="user_roles")
    role: Mapped["Role"] = relationship("Role", back_populates="user_roles")


class UserSession(Base):
    """Tracks active refresh-token sessions."""
    __tablename__ = "user_sessions"
    __table_args__ = {"schema": "esign"}

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4,
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.users.id", ondelete="CASCADE"),
        nullable=False, index=True,
    )
    refresh_token_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    jwt_id: Mapped[str | None] = mapped_column(String(255), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(45), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default="true")
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    def __repr__(self) -> str:
        return f"<UserSession(id={self.id}, user_id={self.user_id})>"
