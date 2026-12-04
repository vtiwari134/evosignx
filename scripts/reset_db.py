"""
Evolex eSign — Database Reset Script.

Drops all objects in the 'esign' schema (and public schema tables owned by the app),
then recreates everything from the current SQLAlchemy models.

Usage: python -m scripts.reset_db
"""

import asyncio
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import text
from app.core.config import get_settings
from app.core.database import get_engine
from app.models import Base


async def reset():
    settings = get_settings()
    engine = get_engine()

    print("=" * 60)
    print("  EVOLEX ESIGN — DATABASE RESET")
    print("=" * 60)
    print(f"  Database: {settings.db_name}")
    print(f"  Host:     {settings.db_host}:{settings.db_port}")
    print("=" * 60)

    async with engine.begin() as conn:
        # 1. Drop the esign schema entirely (cascade drops all tables, enums, etc.)
        print("\n[1/4] Dropping 'esign' schema (CASCADE)...")
        await conn.execute(text("DROP SCHEMA IF EXISTS esign CASCADE"))
        print("       Done.")

        # 2. Drop any leftover tables in public schema (old schema layout)
        print("[2/4] Dropping leftover public-schema tables...")
        # Get list of tables in public schema
        result = await conn.execute(text("""
            SELECT tablename FROM pg_tables
            WHERE schemaname = 'public'
              AND tablename NOT IN ('spatial_ref_sys')
        """))
        public_tables = [row[0] for row in result.fetchall()]
        if public_tables:
            for table in public_tables:
                await conn.execute(text(f'DROP TABLE IF EXISTS public."{table}" CASCADE'))
                print(f"       Dropped public.{table}")
        else:
            print("       No leftover tables found.")

        # 3. Drop leftover enum types in public schema
        print("[3/4] Dropping leftover public-schema enum types...")
        result = await conn.execute(text("""
            SELECT t.typname
            FROM pg_type t
            JOIN pg_namespace n ON n.oid = t.typnamespace
            WHERE n.nspname = 'public'
              AND t.typtype = 'e'
        """))
        public_enums = [row[0] for row in result.fetchall()]
        if public_enums:
            for enum_name in public_enums:
                await conn.execute(text(f'DROP TYPE IF EXISTS public."{enum_name}" CASCADE'))
                print(f"       Dropped public.{enum_name}")
        else:
            print("       No leftover enums found.")

        # 4. Recreate esign schema and all tables
        print("[4/4] Creating 'esign' schema and all tables from models...")
        await conn.execute(text("CREATE SCHEMA IF NOT EXISTS esign"))
        await conn.run_sync(Base.metadata.create_all)
        print("       Done.")

    await engine.dispose()

    print("\n" + "=" * 60)
    print("  DATABASE RESET COMPLETE")
    print("  All tables recreated in the 'esign' schema.")
    print("=" * 60)
    print("\n  Next step: run seed data")
    print("    python -m scripts.seed_data")
    print("=" * 60)


if __name__ == "__main__":
    asyncio.run(reset())
