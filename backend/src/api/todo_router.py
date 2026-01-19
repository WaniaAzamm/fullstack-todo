"""
Todo router for the Todo application.
Handles CRUD operations for todos with user authentication.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import Annotated, List
from uuid import UUID
from ..database.database import engine
from ..models.todo import Todo, TodoCreate, TodoRead, TodoUpdate
from ..models.user import User
from ..services.todo_service import (
    create_todo, get_todos_for_user, get_todo_by_id,
    update_todo, delete_todo, toggle_todo_completion
)
from ..middleware.auth_middleware import get_current_user, get_db_session
from ..database.config import settings

todo_router = APIRouter()


@todo_router.get("/", response_model=List[TodoRead])
def read_todos(
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[Session, Depends(get_db_session)],
    skip: int = 0,
    limit: int = 100
):
    """Get all todos for the current user."""
    todos = get_todos_for_user(session, current_user.id, skip=skip, limit=limit)
    return todos


@todo_router.post("/", response_model=TodoRead)
def create_todo_endpoint(
    todo_create: TodoCreate,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[Session, Depends(get_db_session)]
):
    """Create a new todo for the current user."""
    # Additional validation can be added here if needed
    if len(todo_create.title.strip()) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Todo title cannot be empty"
        )

    db_todo = create_todo(session, todo_create, current_user.id)
    return db_todo


@todo_router.get("/{todo_id}", response_model=TodoRead)
def read_todo(
    todo_id: UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[Session, Depends(get_db_session)]
):
    """Get a specific todo by ID."""
    db_todo = get_todo_by_id(session, todo_id, current_user.id)
    if db_todo is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return db_todo


@todo_router.put("/{todo_id}", response_model=TodoRead)
def update_todo_endpoint(
    todo_id: UUID,
    todo_update: TodoUpdate,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[Session, Depends(get_db_session)]
):
    """Update a specific todo."""
    db_todo = update_todo(session, todo_id, todo_update, current_user.id)
    if db_todo is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return db_todo


@todo_router.delete("/{todo_id}")
def delete_todo_endpoint(
    todo_id: UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[Session, Depends(get_db_session)]
):
    """Delete a specific todo."""
    success = delete_todo(session, todo_id, current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return {"message": "Todo deleted successfully"}


@todo_router.patch("/{todo_id}/toggle-status", response_model=TodoRead)
def toggle_todo_status(
    todo_id: UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    session: Annotated[Session, Depends(get_db_session)]
):
    """Toggle the completion status of a specific todo."""
    db_todo = toggle_todo_completion(session, todo_id, current_user.id)
    if db_todo is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return db_todo