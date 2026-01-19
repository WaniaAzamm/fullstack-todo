# Data Model: Todo Evolution Phase I

## Task Entity

**Description**: Represents a single todo item in the application

**Fields**:
- `id` (integer): Unique identifier for the task, auto-generated
- `description` (string): Text description of the task, required
- `completed` (boolean): Completion status of the task, default false

**Validation Rules**:
- `id` must be unique within the task list
- `description` must not be empty or contain only whitespace
- `completed` must be either true or false

**State Transitions**:
- Default state: `completed = false`
- When marked complete: `completed = true`
- When marked incomplete: `completed = false`

## Task List Collection

**Description**: In-memory collection of Task entities

**Operations**:
- Add: Insert new Task with auto-generated unique ID
- Read: Retrieve all Tasks or a specific Task by ID
- Update: Modify Task description or completion status by ID
- Delete: Remove Task by ID

**Constraints**:
- All IDs must be unique within the collection
- No persistence outside of application runtime
- Single-user access (no concurrent access concerns)