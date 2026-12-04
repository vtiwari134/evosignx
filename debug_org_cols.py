import asyncio, asyncpg
from app.core.config import get_settings
async def main():
    conn = await asyncpg.connect(get_settings().database_url_sync)
    rows = await conn.fetch(
        "SELECT column_name, data_type, is_nullable "
        "FROM information_schema.columns "
        "WHERE table_schema = 'esign' AND table_name = 'organizations' "
        "ORDER BY ordinal_position"
    )
    for r in rows:
        print(f"  {r['column_name']:30s} {r['data_type']:25s} nullable={r['is_nullable']}")
    await conn.close()
asyncio.run(main())
