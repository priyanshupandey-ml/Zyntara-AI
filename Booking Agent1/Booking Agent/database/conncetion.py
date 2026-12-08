import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

load_dotenv()

Db_url = os.getenv("DB_URL")
if not Db_url:
    raise RuntimeError("DB_URL is not set. Copy .env.example to .env and fill it in.")

# pool_pre_ping drops stale connections (Supabase closes idle ones);
# Supabase requires SSL, which is enforced via ?sslmode=require in DB_URL.
engine = create_engine(Db_url, echo=False, pool_pre_ping=True, pool_recycle=1800)
SessionLocal = sessionmaker(bind=engine, expire_on_commit=True)
