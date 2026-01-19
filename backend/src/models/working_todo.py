"""
Working Todo data model for the Todo application.
"""

from sqlmodel import SQLModel, Field
from typing import Optional
import uuid
from datetime import datetime, timezone
from sqlalchemy.sql import func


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
    user_id: uuid.UUID = Field(foreign_key="user.id")