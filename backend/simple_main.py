"""
Simple working main for the Todo application API.
"""

from fastapi import FastAPI
from src.models.working_user import User
from src.models.working_todo import Todo

app = FastAPI(title="Todo API", version="1.0.0")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo API"}

@app.get("/users")
def get_users():
    return []

@app.get("/todos")
def get_todos():
    return []

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)