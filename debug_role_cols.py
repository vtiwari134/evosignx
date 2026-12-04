import asyncio, asyncpg
from app.core.config import get_settings
async def main():
    conn = await asyncpg.connect(get_settings().database_url_sync)
    for table in ['roles', 'permissions', 'role_permissions']:
        print(f"\n=== esign.{table} ===")
        rows = await conn.fetch(
            "SELECT column_name, data_type, is_nullable "
            "FROM information_schema.columns "
            "WHERE table_schema = 'esign' AND table_name = $1 "
            "ORDER BY ordinal_position", table
        )
        for r in rows:
            print(f"  {r['column_name']:30s} {r['data_type']:25s} nullable={r['is_nullable']}")
    await conn.close()
asyncio.run(main())
