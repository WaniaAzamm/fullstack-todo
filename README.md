# Cloud Native Todo Chatbot - Kubernetes Deployment

This project implements Phase IV: Local Kubernetes Deployment of the Cloud Native Todo Chatbot application using Node.js/Express backend and React/Vite frontend.

## Architecture Overview

- **Frontend**: React/Vite application served via Nginx (port 80)
- **Backend**: Node.js/Express API server (port 3000)
- **Deployment**: Kubernetes with Helm charts
- **Local Environment**: Minikube cluster

## Components

### Backend (Node.js/Express)
- Located in `backend-express/`
- Provides REST API for todos at `/api/todos`
- Includes chat functionality at `/api/chat`
- Health check endpoint at `/api/health`

### Frontend (React/Vite)
- Located in `frontend-vite/`
- Multi-stage Docker build with Nginx runtime
- Proxies API requests to backend
- Responsive UI for todo management and chat

### Kubernetes Deployment
- Helm chart in `charts/todo-chatbot/`
- Backend deployment with 2 replicas
- Frontend deployment with 1 replica
- Services for internal communication
- Optional Ingress configuration
- ConfigMap for shared configuration

## Deployment Requirements

- Docker Desktop (with Gordon AI Agent recommended)
- Minikube
- kubectl
- Helm
- kubectl-ai (recommended for AI-powered operations)
- Kagent (recommended for AI-powered operations)

## Gordon Prompts for Containerization

```bash
# Backend containerization
docker ai "containerize my Node.js Todo backend in ./backend-express with multi-stage, non-root, port 3000"

# Frontend containerization
docker ai "containerize my React/Vite Todo frontend in ./frontend-vite with multi-stage build using Nginx runtime, non-root, port 80"
```

## kubectl-ai Prompts for Kubernetes Operations

```bash
# Generate deployment
kubectl-ai "generate Helm deployment for Node.js backend with 2 replicas, port 3000, resources limits CPU 500m mem 256Mi"

# Check resources
kubectl-ai "show resource usage for all pods in todo-chatbot namespace"

# Scale deployments
kubectl-ai "scale backend deployment to 4 replicas in todo-chatbot"
```

## kagent Prompts for Advanced Operations

```bash
# Create full chart
kagent "create full Helm chart for todo chatbot with frontend and backend deployments"

# Analyze cluster
kagent "analyze cluster health and suggest improvements for todo-chatbot deployments"

# Optimize resources
kagent "recommend resource optimization for todo-chatbot deployments"
```

## Deployment Steps

1. Start Minikube:
```bash
minikube start --driver=docker
```

2. Set Docker environment to Minikube:
```bash
eval $(minikube docker-env)
```

3. Build Docker images:
```bash
cd backend-express
docker build -t todo-backend:latest .
cd ../frontend-vite
docker build -t todo-frontend:latest .
cd ..
```

4. Enable ingress addon:
```bash
minikube addons enable ingress
```

5. Install Helm chart:
```bash
helm install todo-chatbot ./charts/todo-chatbot --set ingress.enabled=true
```

6. Verify deployment:
```bash
kubectl get pods
kubectl get services
minikube service todo-chatbot-frontend --url
```

## AIOps / Intelligent Operations

7 example natural language commands for post-deployment ops using kubectl-ai and kagent:

1. `kubectl-ai "scale backend deployment to 4 replicas"`
2. `kubectl-ai "show logs for all frontend pods in todo namespace"`
3. `kubectl-ai "optimize resource requests for all deployments in todo namespace"`
4. `kubectl-ai "debug why backend pods are in CrashLoopBackOff"`
5. `kagent "analyze cluster health and suggest fixes for todo-chatbot"`
6. `kubectl-ai "rollout restart deployment todo-chatbot-backend"`
7. `kubectl-ai "get health status of all pods in todo-chatbot namespace"`

## Troubleshooting

If experiencing issues, refer to the `TROUBLESHOOTING.md` file for common solutions and AI-powered debugging commands.

## Cleanup

To remove the deployment:
```bash
helm uninstall todo-chatbot
minikube stop
```