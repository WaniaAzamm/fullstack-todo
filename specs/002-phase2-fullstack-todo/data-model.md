# Data Model: Phase II Todo App

## User Entity

**Fields**:
- `id`: UUID (primary key, auto-generated)
- `email`: String (unique, required, indexed)
- `password_hash`: String (required, stored securely)
- `first_name`: String (optional)
- `last_name`: String (optional)
- `created_at`: DateTime (auto-generated)
- `updated_at`: DateTime (auto-generated, updated on change)

**Validation rules**:
- Email must be valid email format
- Email must be unique across all users
- Password must meet security requirements (length, complexity)
- First and last name must be reasonable length limits

**Relationships**:
- One-to-many with Todo (one user can have many todos)

## Todo Entity

**Fields**:
- `id`: UUID (primary key, auto-generated)
- `title`: String (required, max 255 chars)
- `description`: Text (optional, max 1000 chars)
- `is_completed`: Boolean (default: false)
- `created_at`: DateTime (auto-generated)
- `updated_at`: DateTime (auto-generated, updated on change)
- `user_id`: UUID (foreign key to User, required)

**Validation rules**:
- Title is required and non-empty
- Description length is limited
- User_id must reference an existing user
- Only the owner can modify the todo

**State transitions**:
- `pending` → `completed` (when user marks as complete)
- `completed` → `pending` (when user marks as incomplete)

## Relationships

**User → Todo** (One-to-Many):
- A user can own multiple todos
- Todos are deleted when user is deleted (cascade delete)
- Todos are restricted to the owning user only

## Indexes

- User.email: Unique index for fast lookup and uniqueness enforcement
- Todo.user_id: Index for efficient user todo retrieval
- Todo.created_at: Index for sorting and filtering