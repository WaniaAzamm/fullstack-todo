"""
Todo data model for the Todo application.
Defines the Todo entity with required fields and relationships.
"""

from sqlmodel import SQLModel, Field, Relationship
from typing import TYPE_CHECKING, Optional
import uuid
from datetime import datetime, timezone
from sqlalchemy.sql import func

if TYPE_CHECKING:
    from .user import User



def get_utc_now():
    return datetime.now(timezone.utc)


class TodoBase(SQLModel):
    title: str
    description: Optional[str] = None
    is_completed: bool = False


class Todo(TodoBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    title: str = Field(sa_column_kwargs={"max_length": 255})
    description: Optional[str] = Field(default=None, sa_column_kwargs={"max_length": 1000})
    is_completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=get_utc_now)
    updated_at: datetime = Field(default_factory=get_utc_now, sa_column_kwargs={"onupdate": func.now()})

    # Foreign key to user
    user_id: uuid.UUID = Field(foreign_key="user.id")

    # Relationship to user
    user: "User" = Relationship()


class TodoCreate(SQLModel):
    title: str
    description: Optional[str] = None
    is_completed: bool = False


class TodoRead(SQLModel):
    id: uuid.UUID
    title: str
    description: Optional[str]
    is_completed: bool
    created_at: datetime
    updated_at: datetime
    user_id: uuid.UUID


class TodoUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None