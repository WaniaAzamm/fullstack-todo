# Quickstart Guide: Phase II Todo App

## Development Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm/yarn
- Docker (for local Neon PostgreSQL if needed)

### Backend Setup
1. Navigate to the backend directory
2. Install Python dependencies: `pip install -r requirements.txt`
3. Set up environment variables:
   - `DATABASE_URL`: Connection string for Neon PostgreSQL
   - `SECRET_KEY`: Secret key for JWT tokens
   - `BETTER_AUTH_SECRET`: Secret for Better Auth
4. Run database migrations: `alembic upgrade head`
5. Start the server: `uvicorn main:app --reload`

### Frontend Setup
1. Navigate to the frontend directory
2. Install dependencies: `npm install` or `yarn install`
3. Set up environment variables:
   - `NEXT_PUBLIC_API_URL`: Base URL for backend API
4. Start the development server: `npm run dev` or `yarn dev`

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname
SECRET_KEY=your-secret-key-here
BETTER_AUTH_SECRET=your-better-auth-secret
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Running Tests
- Backend: `pytest tests/`
- Frontend: `npm run test` or `yarn test`

## API Endpoints
- Authentication: `/api/auth/signup`, `/api/auth/signin`
- Todos: `/api/todos` (GET, POST), `/api/todos/{id}` (GET, PUT, DELETE), `/api/todos/{id}/toggle-status` (PATCH)

## Development Workflow
1. Create a feature branch from `002-phase2-fullstack-todo`
2. Implement backend API endpoints first
3. Implement database models and services
4. Build frontend components
5. Connect frontend to backend API
6. Test authentication flow
7. Test authorization (users can only access their own todos)