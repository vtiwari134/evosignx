"""
Evolex eSign — Role, Permission and RolePermission Models.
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


class Permission(Base):
    """Permissions table — integer PK, no soft-delete."""
    __tablename__ = "permissions"
    __table_args__ = {"schema": "esign"}

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    code: Mapped[str] = mapped_column(String(100), unique=True, nullable=False, index=True)
    module: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)

    # -- Relationships ---------------------------------------------------------
    role_permissions: Mapped[list[RolePermission]] = relationship(
        "RolePermission", back_populates="permission", lazy="selectin"
    )

    @property
    def name(self) -> str:
        """Backward compat alias — returns code."""
        return self.code

    def __repr__(self) -> str:
        return f"<Permission(code={self.code!r})>"


class Role(Base):
    """Roles table — UUID PK, no soft-delete column in DB."""
    __tablename__ = "roles"
    __table_args__ = {"schema": "esign"}

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4,
    )
    organization_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.organizations.id"), nullable=True, index=True
    )
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_system_role: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)

    # -- Relationships ---------------------------------------------------------
    organization: Mapped[Organization] = relationship("Organization", back_populates="roles")
    role_permissions: Mapped[list[RolePermission]] = relationship(
        "RolePermission", back_populates="role", lazy="selectin", cascade="all, delete-orphan"
    )
    user_roles: Mapped[list["UserRole"]] = relationship("UserRole", back_populates="role", lazy="selectin")

    @property
    def permissions(self) -> list[Permission]:
        return [rp.permission for rp in self.role_permissions if rp.permission]

    # ---- Backward-compat aliases ----
    @property
    def org_id(self) -> uuid.UUID | None:
        return self.organization_id

    @property
    def code(self) -> str:
        return self.name.lower().replace(" ", "_")

    @property
    def is_system(self) -> bool:
        return self.is_system_role

    @property
    def is_active(self) -> bool:
        return True  # No is_active column in DB

    def __repr__(self) -> str:
        return f"<Role(name={self.name!r}, org_id={self.organization_id})>"


class RolePermission(Base):
    """Junction table — composite PK, no surrogate id column."""
    __tablename__ = "role_permissions"
    __table_args__ = {"schema": "esign"}

    role_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("esign.roles.id", ondelete="CASCADE"),
        primary_key=True, nullable=False,
    )
    permission_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("esign.permissions.id", ondelete="CASCADE"),
        primary_key=True, nullable=False,
    )
    granted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False,
    )

    # -- Relationships ---------------------------------------------------------
    role: Mapped[Role] = relationship("Role", back_populates="role_permissions")
    permission: Mapped[Permission] = relationship("Permission", back_populates="role_permissions")


# Forward ref import
from app.models.user import UserRole  # noqa: E402, F401
