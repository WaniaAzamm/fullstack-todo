"""
Database initialization script for the Todo application.
Creates all tables in the database.
"""

from sqlmodel import SQLModel
from src.database.database import engine
from src.models.user import User
from src.models.todo import Todo

def create_db_and_tables():
    """Create all database tables."""
    print("Creating database tables...")
    # Make sure all models are imported before creating tables
    SQLModel.metadata.create_all(engine)
    print("Database tables created successfully!")

if __name__ == "__main__":
    create_db_and_tables()