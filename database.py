"""
Database engine and session factory.
Supports SQLite (default) and PostgreSQL via DATABASE_URL env var.
"""

import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./app.db")

# SQLite requires check_same_thread=False for multi-threaded usage
connect_args = {}
if DATABASE_URL.startswith("sqlite"):
    connect_args["check_same_thread"] = False

engine = create_engine(DATABASE_URL, connect_args=connect_args)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy models."""
    pass


def get_db():
    """
    FastAPI dependency that provides a database session and ensures
    it is closed after each request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
