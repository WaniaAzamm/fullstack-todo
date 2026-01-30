# Cloud Native Todo Chatbot - Kubernetes Deployment

This guide explains how to deploy the Todo Chatbot application to a local Minikube cluster using Helm charts.

## Prerequisites

- Docker Desktop (with Gordon AI Agent enabled, if available)
- Minikube
- kubectl
- Helm
- kubectl-ai (optional, for AI-powered Kubernetes operations)
- Kagent (optional, for AI-powered Kubernetes operations)

## Phase 1: Containerization

### Using Gordon AI Agent (if available):

```bash
# Navigate to backend directory and containerize with Gordon
cd backend
docker ai "create a Dockerfile for my FastAPI application with Python 3.11, install requirements.txt, expose port 8000, and run with uvicorn"

# Navigate to frontend directory and containerize with Gordon
cd ../frontend
docker ai "create a Dockerfile for my Next.js application with Node 18, multi-stage build for production, expose port 3000, and serve with production build"
```

### Using Standard Docker Commands:

Dockerfiles are already created in both the `backend/` and `frontend/` directories.

Build the images:

```bash
# Set Docker environment to Minikube
eval $(minikube docker-env)

# Build backend image
cd backend
docker build -t todo-backend:latest .

# Build frontend image
cd ../frontend
docker build -t todo-frontend:latest .
```

## Phase 2: Helm Chart Structure

The Helm chart is located in `charts/todo-chatbot/` and includes:

- `Chart.yaml`: Chart metadata
- `values.yaml`: Default configuration values
- `templates/_helpers.tpl`: Template helper functions
- `templates/backend-deployment.yaml`: Backend deployment and service
- `templates/frontend-deployment.yaml`: Frontend deployment and service
- `templates/postgres-deployment.yaml`: PostgreSQL deployment (optional)
- `templates/NOTES.txt`: Post-installation notes

## Phase 3: Deployment Steps on Minikube

1. Start Minikube cluster:
```bash
minikube start
```

2. Set Docker environment to Minikube:
```bash
eval $(minikube docker-env)
```

3. Build Docker images (as shown in Phase 1)

4. Install the Helm chart:
```bash
helm install todo-chatbot ./charts/todo-chatbot
```

5. Verify the deployment:
```bash
kubectl get pods
kubectl get services
kubectl get deployments
```

6. Access the application:
```bash
minikube service todo-chatbot-frontend --url
```

## Phase 4: AIOps / Intelligent Operations

Here are useful natural language commands for kubectl-ai and kagent:

### kubectl-ai Commands:
1. `kubectl-ai "scale backend deployment to 4 replicas"`
2. `kubectl-ai "show logs for all frontend pods"`
3. `kubectl-ai "check why backend pods are failing"`
4. `kubectl-ai "optimize resource requests for all deployments"`
5. `kubectl-ai "find pods consuming high CPU"`
6. `kubectl-ai "restart all pods in todo namespace"`
7. `kubectl-ai "debug why frontend can't connect to backend"`

### Kagent Commands:
1. `kagent "analyze cluster health and suggest fixes"`
2. `kagent "generate a scaling strategy for high traffic"`
3. `kagent "check security vulnerabilities in deployed images"`
4. `kagent "monitor resource usage across all deployments"`
5. `kagent "troubleshoot network connectivity between frontend and backend"`
6. `kagent "recommend performance optimizations for the application"`
7. `kagent "create backup strategy for the PostgreSQL database"`

## Troubleshooting

If pods are stuck in `CrashLoopBackOff`:
```bash
kubectl-ai "check why the backend pods are in CrashLoopBackOff"
```

Check all pods status:
```bash
kubectl get pods -o wide
```

View logs for specific pods:
```bash
kubectl logs -l app=backend
kubectl logs -l app=frontend
```

Port forward for local testing:
```bash
kubectl port-forward svc/todo-chatbot-frontend 3000:3000
kubectl port-forward svc/todo-chatbot-backend 8000:8000
```

## Cleanup

To uninstall the Helm release:
```bash
helm uninstall todo-chatbot
```

To stop Minikube:
```bash
minikube stop
```