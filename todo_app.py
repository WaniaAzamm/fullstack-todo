#!/usr/bin/env python3
"""
Todo Application - Evolution of Todo Phase I

A simple console-based todo application that allows users to:
- Add tasks
- View task list
- Update tasks
- Delete tasks
- Mark tasks as complete/incomplete

All data is stored in-memory only and will be lost when the application exits.
"""

class Task:
    """Represents a single todo item in the application."""

    def __init__(self, task_id, description, completed=False):
        """
        Initialize a Task object.

        Args:
            task_id (int): Unique identifier for the task
            description (str): Text description of the task
            completed (bool): Completion status of the task, default False
        """
        self.id = task_id
        self.description = description
        self.completed = completed

    def __str__(self):
        """Return string representation of the task."""
        status = "X" if self.completed else "O"
        return f"[{status}] {self.id}. {self.description}"


def main():
    """Main function to run the todo application."""
    print("Welcome to the Todo Application!")
    print("Type 'help' for available commands or 'exit' to quit.")

    # Initialize in-memory task storage
    tasks = []
    next_id = 1

    while True:
        command = input("\n> ").strip().lower()

        if command in ['exit', 'quit', 'q']:
            print("Goodbye!")
            break
        elif command in ['help', 'h']:
            print_help()
        elif command == 'add':
            add_task_ui(tasks, next_id)
            next_id += 1
        elif command == 'list':
            view_tasks_ui(tasks)
        elif command == 'update':
            update_task_ui(tasks)
        elif command == 'complete':
            mark_task_complete_ui(tasks, True)
        elif command == 'incomplete':
            mark_task_complete_ui(tasks, False)
        elif command == 'delete':
            delete_task_ui(tasks)
        else:
            print(f"Unknown command: {command}. Type 'help' for available commands.")


def print_help():
    """Print help information for available commands."""
    print("\nAvailable commands:")
    print("  add       - Add a new task")
    print("  list      - View all tasks")
    print("  update    - Update a task description")
    print("  complete  - Mark a task as complete")
    print("  incomplete- Mark a task as incomplete")
    print("  delete    - Delete a task")
    print("  help      - Show this help message")
    print("  exit      - Exit the application")


def add_task_ui(tasks, next_id):
    """User interface for adding a new task."""
    description = input("Enter task description: ").strip()

    if not description:
        print("Error: Task description cannot be empty.")
        return

    task = Task(next_id, description, False)
    tasks.append(task)
    print(f"Task added with ID {next_id}: {description}")


def view_tasks_ui(tasks):
    """User interface for viewing all tasks."""
    if not tasks:
        print("No tasks in the list.")
        return

    print("\nYour tasks:")
    for task in tasks:
        print(f"  {task}")


def update_task_ui(tasks):
    """User interface for updating a task description."""
    if not tasks:
        print("No tasks to update.")
        return

    try:
        task_id = int(input("Enter task ID to update: "))
    except ValueError:
        print("Error: Please enter a valid task ID (number).")
        return

    task = find_task_by_id(tasks, task_id)
    if not task:
        print(f"Error: Task with ID {task_id} not found.")
        return

    new_description = input(f"Enter new description for task {task_id}: ").strip()
    if not new_description:
        print("Error: Task description cannot be empty.")
        return

    task.description = new_description
    print(f"Task {task_id} updated: {new_description}")


def mark_task_complete_ui(tasks, completed_status):
    """User interface for marking a task as complete or incomplete."""
    if not tasks:
        print("No tasks to mark.")
        return

    try:
        task_id = int(input(f"Enter task ID to mark {'complete' if completed_status else 'incomplete'}: "))
    except ValueError:
        print("Error: Please enter a valid task ID (number).")
        return

    task = find_task_by_id(tasks, task_id)
    if not task:
        print(f"Error: Task with ID {task_id} not found.")
        return

    task.completed = completed_status
    status_str = "complete" if completed_status else "incomplete"
    print(f"Task {task_id} marked as {status_str}.")


def delete_task_ui(tasks):
    """User interface for deleting a task."""
    if not tasks:
        print("No tasks to delete.")
        return

    try:
        task_id = int(input("Enter task ID to delete: "))
    except ValueError:
        print("Error: Please enter a valid task ID (number).")
        return

    task = find_task_by_id(tasks, task_id)
    if not task:
        print(f"Error: Task with ID {task_id} not found.")
        return

    tasks.remove(task)
    print(f"Task {task_id} deleted.")


def find_task_by_id(tasks, task_id):
    """Find a task by its ID."""
    for task in tasks:
        if task.id == task_id:
            return task
    return None


if __name__ == "__main__":
    main()