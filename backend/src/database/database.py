"""
Database connection module for the Todo application.
Sets up the Neon PostgreSQL connection using SQLModel.
"""

from sqlmodel import create_engine
from .config import settings
from typing import Optional

# Create the database engine with Neon PostgreSQL connection
def get_engine():
    engine = create_engine(
        settings.database_url,
        echo=False,  # Set to True for debugging
        connect_args={"sslmode": "require"}  # Required for Neon
    )
    return engine

engine = get_engine()