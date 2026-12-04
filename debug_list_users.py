"""Check existing users in DB, then trace the full request path."""
import asyncio
import traceback

async def main():
    from sqlalchemy import select, text
    from sqlalchemy.orm import selectinload

    from app.core.database import get_session_factory, set_tenant_schema
    from app.core.config import get_settings
    from app.models.user import User
    from app.services.user_service import UserService

    settings = get_settings()
    factory = get_session_factory()

    async with factory() as session:
        await set_tenant_schema(session, settings.db_default_schema)

        # 0. List all users in DB
        print("=== Step 0: List all users in DB ===")
        result = await session.execute(select(User).where(User.deleted_at.is_(None)))
        all_users = list(result.scalars().all())
        if not all_users:
            print("  No users found in the database!")
            return
        for u in all_users:
            print(f"  {u.id} | {u.email} | {u.full_name} | org_id={u.organization_id}")

        user = all_users[0]  # Use first user
        print(f"\n  Using user: {user.email}")

        # 1. Load user WITH organization eagerly (same as get_current_user does)
        print("\n=== Step 1: Load user with organization (simulates get_current_user) ===")
        try:
            stmt = (
                select(User)
                .options(
                    selectinload(User.user_roles),
                    selectinload(User.organization),
                )
                .where(User.id == user.id)
            )
            result = await session.execute(stmt)
            loaded_user = result.scalar_one_or_none()
            print(f"  Loaded: {loaded_user.email}")
            print(f"  Organization: {loaded_user.organization}")
            print(f"  org_id property: {loaded_user.org_id}")
        except Exception as e:
            print(f"  FAILED at user+org load: {type(e).__name__}: {e}")
            traceback.print_exc()
            return

        # 2. Call list_users
        print("\n=== Step 2: list_users (simulates service layer) ===")
        try:
            service = UserService(session)
            items, total = await service.list_users(loaded_user.org_id, page=1, page_size=20)
            print(f"  Success! total={total}, items={len(items)}")
        except Exception as e:
            print(f"  FAILED at list_users: {type(e).__name__}: {e}")
            traceback.print_exc()
            return

        # 3. Serialization
        print("\n=== Step 3: Serialize (simulates route handler) ===")
        try:
            serialized = [
                {"id": str(u.id), "email": u.email, "first_name": u.first_name,
                 "last_name": u.last_name, "is_active": u.is_active}
                for u in items
            ]
            print(f"  Serialized OK: {serialized}")
        except Exception as e:
            print(f"  FAILED at serialization: {type(e).__name__}: {e}")
            traceback.print_exc()

asyncio.run(main())
