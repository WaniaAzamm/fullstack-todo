"""
Todo service for the Todo application.
Handles business logic for todo operations.
"""

from sqlmodel import Session, select
from typing import List, Optional
from uuid import UUID
from ..models.todo import Todo, TodoCreate, TodoUpdate
from ..models.user import User


def create_todo(session: Session, todo_create: TodoCreate, user_id: UUID) -> Todo:
    """Create a new todo for a user."""
    db_todo = Todo(
        title=todo_create.title,
        description=todo_create.description,
        is_completed=todo_create.is_completed,
        user_id=user_id
    )

    session.add(db_todo)
    session.commit()
    session.refresh(db_todo)

    return db_todo


def get_todos_for_user(session: Session, user_id: UUID, skip: int = 0, limit: int = 100) -> List[Todo]:
    """Get all todos for a specific user."""
    statement = select(Todo).where(Todo.user_id == user_id).offset(skip).limit(limit)
    return session.exec(statement).all()


def get_todo_by_id(session: Session, todo_id: UUID, user_id: UUID) -> Optional[Todo]:
    """Get a specific todo by ID for a specific user."""
    statement = select(Todo).where(Todo.id == todo_id, Todo.user_id == user_id)
    return session.exec(statement).first()


def update_todo(session: Session, todo_id: UUID, todo_update: TodoUpdate, user_id: UUID) -> Optional[Todo]:
    """Update a specific todo for a user."""
    db_todo = get_todo_by_id(session, todo_id, user_id)
    if db_todo is None:
        return None

    todo_data = todo_update.dict(exclude_unset=True)
    for field, value in todo_data.items():
        setattr(db_todo, field, value)

    session.add(db_todo)
    session.commit()
    session.refresh(db_todo)

    return db_todo


def delete_todo(session: Session, todo_id: UUID, user_id: UUID) -> bool:
    """Delete a specific todo for a user."""
    db_todo = get_todo_by_id(session, todo_id, user_id)
    if db_todo is None:
        return False

    session.delete(db_todo)
    session.commit()
    return True


def toggle_todo_completion(session: Session, todo_id: UUID, user_id: UUID) -> Optional[Todo]:
    """Toggle the completion status of a specific todo for a user."""
    db_todo = get_todo_by_id(session, todo_id, user_id)
    if db_todo is None:
        return None

    db_todo.is_completed = not db_todo.is_completed
    session.add(db_todo)
    session.commit()
    session.refresh(db_todo)

    return db_todo