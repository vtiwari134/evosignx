import asyncio
import asyncpg
import json

from app.core.config import get_settings

async def main():
    conn = await asyncpg.connect(get_settings().database_url_sync)
    
    # 1. Get an organization
    org = await conn.fetchrow('SELECT id, name FROM esign.organizations LIMIT 1')
    org_id = str(org['id']) if org else "NO_ORG"
    
    # 2. Get a role for that organization
    role = await conn.fetchrow('SELECT id, name FROM esign.roles WHERE organization_id = $1 LIMIT 1', org['id'])
    role_id = str(role['id']) if role else "NO_ROLE"
    
    # 3. Get an active user
    user = await conn.fetchrow("SELECT id, email FROM esign.users WHERE status = 'active' LIMIT 1")
    user_id = str(user['id']) if user else "NO_USER"
    
    # 4. Generate Create User JSON
    create_user_json = {
        "email": "test.newuser@example.com",
        "password": "StrongPassword123!",
        "first_name": "Test",
        "last_name": "User",
        "phone": "+1234567890",
        "role_ids": [role_id] if role_id != "NO_ROLE" else []
    }
    
    print("--- POST /api/v1/users (Create User) ---")
    print(json.dumps(create_user_json, indent=2))
    print("\n--- PUT /api/v1/users/{user_id} (Update User) ---")
    print(f"URL Parameter user_id: {user_id}")
    print(json.dumps({
        "first_name": "Updated",
        "last_name": "Name",
        "phone": "+9876543210"
    }, indent=2))

    print("\n--- PUT /api/v1/users/{user_id}/roles (Assign Roles) ---")
    print(f"URL Parameter user_id: {user_id}")
    print(json.dumps({
        "role_ids": [role_id] if role_id != "NO_ROLE" else []
    }, indent=2))
    
    await conn.close()

asyncio.run(main())
