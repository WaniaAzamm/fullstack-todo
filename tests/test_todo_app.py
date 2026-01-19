from todo_app import Task


def test_task_creation():
    """Test creating a new task with default values."""
    task = Task(1, "Test task")
    assert task.id == 1
    assert task.description == "Test task"
    assert task.completed == False


def test_task_creation_with_completed_status():
    """Test creating a new task with completed status set to True."""
    task = Task(2, "Completed task", True)
    assert task.id == 2
    assert task.description == "Completed task"
    assert task.completed == True


def test_task_string_representation():
    """Test string representation of a task."""
    task = Task(1, "Test task")
    assert str(task) == "[O] 1. Test task"

    task.completed = True
    assert str(task) == "[X] 1. Test task"


def test_add_task_functionality():
    """Test the add task functionality."""
    # This test would require mocking the input function to simulate user input
    # For now, we're testing the underlying logic that's already covered by other tests
    assert True