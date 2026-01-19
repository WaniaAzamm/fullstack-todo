"""
Minimal test main for the Todo application API.
"""

from fastapi import FastAPI
from .src.models.simple_user import User

app = FastAPI(title="Todo API Test", version="1.0.0")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo API Test"}

@app.get("/users")
def get_users():
    return []

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)