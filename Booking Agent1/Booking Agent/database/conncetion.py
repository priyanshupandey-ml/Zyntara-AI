from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os
load_dotenv()
Db_url=os.getenv("DB_URL")

engine=create_engine(Db_url,echo=False)
SessionLocal=sessionmaker(bind=engine,expire_on_commit=True)