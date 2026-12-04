"""
Evolex eSign — Database Seed Script.

Creates the initial superuser organization, admin role with full permissions,
and the superuser account.

Usage: python -m scripts.seed_data
"""

import asyncio
import sys
import os
from datetime import datetime, timezone

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.config import get_settings
from app.core.database import get_engine, get_session_factory
from app.models import Base, Organization, Permission, Role, RolePermission, User, UserRole
from app.security.password import hash_password

# Default permissions
DEFAULT_PERMISSIONS = [
    ("users.create", "users", "Permission to create users"),
    ("users.read", "users", "Permission to read users"),
    ("users.update", "users", "Permission to update users"),
    ("users.delete", "users", "Permission to delete users"),
    ("roles.manage", "roles", "Permission to manage roles"),
    ("documents.upload", "documents", "Permission to upload documents"),
    ("documents.read", "documents", "Permission to read documents"),
    ("documents.delete", "documents", "Permission to delete documents"),
    ("documents.download", "documents", "Permission to download documents"),
    ("workflows.create", "workflows", "Permission to create workflows"),
    ("workflows.read", "workflows", "Permission to read workflows"),
    ("workflows.update", "workflows", "Permission to update workflows"),
    ("workflows.delete", "workflows", "Permission to delete workflows"),
    ("workflows.launch", "workflows", "Permission to launch workflows"),
    ("workflows.cancel", "workflows", "Permission to cancel workflows"),
    ("signatories.manage", "signatories", "Permission to manage signatories"),
    ("signatures.capture", "signatures", "Permission to capture signatures"),
    ("notifications.read", "notifications", "Permission to read notifications"),
    ("audit.read", "audit", "Permission to read audit trail"),
    ("dashboard.read", "dashboard", "Permission to read dashboard"),
    ("organization.manage", "organization", "Permission to manage organization"),
]


async def seed():
    settings = get_settings()
    now = datetime.now(timezone.utc)

    # Ensure the esign schema and all tables exist
    async with get_engine().begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with get_session_factory()() as session:
        # Set search_path to esign schema
        from sqlalchemy import text
        await session.execute(text("SET search_path TO esign, public"))

        # 1. Create default organization
        org = Organization(
            name="Evolex Technologies",
            code="evolex-technologies",
            contact_email="admin@evolex.com",
            subscription_plan="enterprise",
            max_users=1000,
            max_documents_per_month=100000,
        )
        session.add(org)
        await session.flush()

        # 2. Create permissions
        permissions = []
        for code, module, description in DEFAULT_PERMISSIONS:
            perm = Permission(
                code=code,
                module=module,
                description=description,
                created_at=now,
            )
            session.add(perm)
            permissions.append(perm)
        await session.flush()

        # 3. Create admin role
        admin_role = Role(
            organization_id=org.id,
            name="Super Administrator",
            description="Full access to all platform features",
            is_system_role=True,
            created_at=now,
            updated_at=now,
        )
        session.add(admin_role)
        await session.flush()

        # 4. Assign all permissions to admin role
        for perm in permissions:
            session.add(RolePermission(
                role_id=admin_role.id,
                permission_id=perm.id,
                granted_at=now,
            ))
        await session.flush()

        # 5. Create superuser
        superuser = User(
            organization_id=org.id,
            email="admin@evolex.com",
            full_name="System Administrator",
            password_hash=hash_password("Admin@123456"),
            status="active",
            is_email_verified=True,
        )
        session.add(superuser)
        await session.flush()

        # 6. Assign admin role to superuser
        session.add(UserRole(
            user_id=superuser.id,
            role_id=admin_role.id,
            assigned_at=now,
        ))

        await session.commit()

        print("=" * 60)
        print("  EVOLEX ESIGN — DATABASE SEEDED SUCCESSFULLY")
        print("=" * 60)
        print(f"  Organization:  {org.name} (code: {org.code})")
        print(f"  Admin Email:   admin@evolex.com")
        print(f"  Admin Password: Admin@123456")
        print(f"  Permissions:   {len(permissions)} created")
        print(f"  Admin Role:    {admin_role.name}")
        print("=" * 60)
        print("  WARNING: CHANGE THE ADMIN PASSWORD IMMEDIATELY!")
        print("=" * 60)


if __name__ == "__main__":
    asyncio.run(seed())
