"""
One-off migration: copy schema + data from the local PostgreSQL DB to Supabase.

Usage (from the "Booking Agent" folder, venv active):
    # LOCAL_DB_URL defaults to DB_URL from .env; set SUPABASE_DB_URL in .env or shell
    python -m database.migrate_to_supabase

Safe to re-run only on an empty target: it aborts if a target table already has rows.
"""
import os

from dotenv import load_dotenv
from sqlalchemy import Identity, MetaData, create_engine, inspect, text

load_dotenv()

LOCAL_URL = os.getenv("LOCAL_DB_URL") or os.getenv("DB_URL")
SUPABASE_URL = os.getenv("SUPABASE_DB_URL")
BATCH = 1000


def main() -> None:
    if not LOCAL_URL or not SUPABASE_URL:
        raise SystemExit("Set DB_URL (local) and SUPABASE_DB_URL in .env first.")
    if LOCAL_URL == SUPABASE_URL:
        raise SystemExit("Local and Supabase URLs are identical - refusing to run.")

    src = create_engine(LOCAL_URL)
    dst = create_engine(SUPABASE_URL, pool_pre_ping=True)

    # 1. Reflect local schema (public schema only)
    meta = MetaData()
    meta.reflect(bind=src, schema="public")
    tables = meta.sorted_tables  # parents before children (FK order)
    print("Tables:", [t.name for t in tables])

    # 2. Serial columns reflect as nextval('seq') defaults, which don't exist on
    #    the target; swap them for identity columns.
    serial_cols = []
    for t in tables:
        for c in t.columns:
            d = str(c.server_default.arg) if c.server_default is not None else ""
            if "nextval(" in d:
                c.server_default = None
                c.identity = Identity(always=False)
                serial_cols.append((t.name, c.name))

    # 3. Refuse to overwrite existing data
    existing = inspect(dst).get_table_names(schema="public")
    clash = [t.name for t in tables if t.name in existing]
    if clash:
        raise SystemExit(f"Target already has tables {clash}; drop them or use a fresh project.")

    meta.create_all(dst)

    # 4. Copy rows
    with src.connect() as s, dst.begin() as d:
        for t in tables:
            result = s.execute(t.select())
            total = 0
            while True:
                rows = result.mappings().fetchmany(BATCH)
                if not rows:
                    break
                d.execute(t.insert(), [dict(r) for r in rows])
                total += len(rows)
            print(f"  {t.name}: {total} rows")

        # 5. Move identity counters past the copied ids
        for table, col in serial_cols:
            d.execute(text(
                f"SELECT setval(pg_get_serial_sequence('public.{table}', '{col}'), "
                f"COALESCE((SELECT MAX({col}) FROM public.{table}), 0) + 1, false)"
            ))

    print("Done. Now set DB_URL to your Supabase URL in .env and restart the API.")


if __name__ == "__main__":
    main()
