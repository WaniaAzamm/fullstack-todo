"""
User service for the Todo application.
Handles business logic for user operations.
"""

from sqlmodel import Session, select
from typing import Optional
from ..models.user import User, UserCreate
from ..utils.auth import hash_password, verify_password


def create_user(session: Session, user_create: UserCreate) -> User:
    """Create a new user in the database."""
    # Hash the password
    hashed_password = hash_password(user_create.password)

    # Create user object
    db_user = User(
        email=user_create.email,
        password_hash=hashed_password,
        first_name=user_create.first_name,
        last_name=user_create.last_name
    )

    # Add to session and commit
    session.add(db_user)
    session.commit()
    session.refresh(db_user)

    return db_user


def authenticate_user(session: Session, email: str, password: str) -> Optional[User]:
    """Authenticate user by email and password."""
    # Find user by email
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()

    # Verify user exists and password is correct
    if user and verify_password(password, user.password_hash):
        return user

    return None


def get_user_by_email(session: Session, email: str) -> Optional[User]:
    """Get a user by their email."""
    statement = select(User).where(User.email == email)
    return session.exec(statement).first()


def get_user_by_id(session: Session, user_id: str) -> Optional[User]:
    """Get a user by their ID."""
    statement = select(User).where(User.id == user_id)
    return session.exec(statement).first()