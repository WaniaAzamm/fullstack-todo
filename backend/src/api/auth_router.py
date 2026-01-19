"""
Authentication router for the Todo application.
Handles user registration and signin endpoints.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import Annotated
from datetime import timedelta
from ..database.database import engine
from ..models.user import User, UserCreate, UserRead, UserLogin
from ..services.user_service import create_user, authenticate_user
from ..utils.auth import create_access_token
from ..database.config import settings

auth_router = APIRouter()


def get_session():
    with Session(engine) as session:
        yield session


@auth_router.post("/signup", response_model=UserRead)
def register_user(user_data: UserCreate, session: Annotated[Session, Depends(get_session)]):
    """Register a new user."""
    # Check if user already exists
    existing_user = session.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists"
        )

    # Validate password confirmation
    if user_data.password != user_data.password_confirm:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwords do not match"
        )

    # Create user
    db_user = create_user(session, user_data)
    return db_user


@auth_router.post("/signin")
def signin_user(user_credentials: UserLogin, session: Annotated[Session, Depends(get_session)]):
    """Authenticate user and return access token."""
    user = authenticate_user(
        session,
        user_credentials.email,
        user_credentials.password
    )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create access token
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.email, "user_id": str(user.id)},
        expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name
        }
    }