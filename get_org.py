import asyncio
import asyncpg

from app.core.config import get_settings

async def main():
    conn = await asyncpg.connect(get_settings().database_url_sync)
    rows = await conn.fetch('SELECT id, name FROM esign.organizations LIMIT 1')
    if rows:
        print(f"ORG_ID={rows[0]['id']}")
    else:
        print("NO_ORGS")
    
    # Generate bcrypt hash manually.
    import bcrypt
    password = b"password123"
    hashed = bcrypt.hashpw(password, bcrypt.gensalt()).decode("utf-8")
    print(f"HASH={hashed}")
    
    await conn.close()

asyncio.run(main())
