import asyncio
import asyncpg
import uuid

from app.core.config import get_settings

async def main():
    conn = await asyncpg.connect(get_settings().database_url_sync)
    
    org = await conn.fetchrow('SELECT id FROM esign.organizations LIMIT 1')
    org_id = org['id']
    
    # Check if role exists
    role = await conn.fetchrow("SELECT id FROM esign.roles WHERE name = 'System Admin' AND organization_id = $1", org_id)
    if not role:
        role_id = uuid.uuid4()
        await conn.execute("""
            INSERT INTO esign.roles (id, organization_id, name, description, is_system_role, created_at, updated_at)
            VALUES ($1, $2, 'System Admin', 'Full access', true, now(), now())
        """, role_id, org_id)
        print(f"Inserted Role ID: {role_id}")
    else:
        role_id = role['id']
        print(f"Existing Role ID: {role_id}")

    # Re-run the payload generator logic here so it outputs the correct JSON
    user = await conn.fetchrow("SELECT id FROM esign.users WHERE status = 'active' LIMIT 1")
    user_id = str(user['id']) if user else "NO_USER"

    print("\n\n--- POST /api/v1/users (Create User) ---")
    print(f"""{{
  "email": "test.newuser@example.com",
  "password": "StrongPassword123!",
  "first_name": "Test",
  "last_name": "User",
  "phone": "+1234567890",
  "role_ids": [
    "{role_id}"
  ]
}}""")

    print("\n--- PUT /api/v1/users/{user_id} (Update User) ---")
    print(f"URL Parameter user_id: {user_id}")
    print(f"""{{
  "first_name": "Updated",
  "last_name": "Name",
  "phone": "+9876543210"
}}""")

    print("\n--- PUT /api/v1/users/{user_id}/roles (Assign Roles) ---")
    print(f"URL Parameter user_id: {user_id}")
    print(f"""{{
  "role_ids": [
    "{role_id}"
  ]
}}""")
    
    await conn.close()

asyncio.run(main())
