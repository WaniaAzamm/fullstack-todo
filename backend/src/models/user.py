"""
User data model for the Todo application.
Defines the User entity with required fields and relationships.
"""

from sqlmodel import SQLModel, Field, Relationship
from typing import TYPE_CHECKING, Optional, List
import uuid
from datetime import datetime, timezone
from sqlalchemy import DateTime
from sqlalchemy.sql import func

if TYPE_CHECKING:
    from .todo import Todo



def get_utc_now():
    return datetime.now(timezone.utc)


class UserBase(SQLModel):
    email: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None


class User(UserBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    email: str = Field(sa_column_kwargs={"unique": True, "max_length": 255})
    password_hash: str
    first_name: Optional[str] = Field(default=None, sa_column_kwargs={"max_length": 100})
    last_name: Optional[str] = Field(default=None, sa_column_kwargs={"max_length": 100})
    created_at: datetime = Field(default_factory=get_utc_now)
    updated_at: datetime = Field(default_factory=get_utc_now, sa_column_kwargs={"onupdate": func.now()})

    # Relationship to todos (temporarily commented out due to circular reference issue)
    # todos: "List[Todo]" = Relationship(back_populates="user")


class UserCreate(UserBase):
    password: str
    password_confirm: str


class UserRead(SQLModel):
    id: uuid.UUID
    email: str
    first_name: Optional[str]
    last_name: Optional[str]
    created_at: datetime
    updated_at: datetime


class UserUpdate(SQLModel):
    email: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None


class UserLogin(SQLModel):
    email: str
    password: str