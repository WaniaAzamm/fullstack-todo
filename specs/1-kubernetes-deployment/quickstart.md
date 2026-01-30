# Quickstart Guide: Todo Chatbot Kubernetes Deployment

## Overview
This guide provides a rapid path to deploy the Todo Chatbot application to a local Minikube cluster using Helm charts.

## Prerequisites

### Required Tools
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) with Docker Engine
- [Minikube](https://minikube.sigs.k8s.io/docs/start/) (v1.28 or higher)
- [kubectl](https://kubernetes.io/docs/tasks/tools/) (v1.25 or higher)
- [Helm](https://helm.sh/docs/intro/install/) (v3.10 or higher)

### Optional AI Tools (for enhanced operations)
- [kubectl-ai](https://github.com/itaysk/kubectl-ai) - AI-powered kubectl plugin
- [Kagent](https://github.com/Azure/kagent) - AI-powered Kubernetes assistant (if available)

### Verify Prerequisites
```bash
# Check required tools
docker --version
minikube version
kubectl version --client
helm version

# Check optional tools
kubectl-ai --help  # if installed
```

## Rapid Deployment Steps

### 1. Start Minikube Cluster
```bash
# Start Minikube with Docker driver
minikube start --driver=docker

# Enable ingress addon for advanced routing (optional)
minikube addons enable ingress
```

### 2. Set Docker Environment
```bash
# Point Docker CLI to Minikube's Docker daemon
eval $(minikube docker-env)
```

### 3. Build Docker Images
```bash
# Build backend image
cd backend-express
docker build -t todo-backend:latest .

# Build frontend image
cd ../frontend-vite
docker build -t todo-frontend:latest .

# Return to project root
cd ..
```

### 4. Deploy with Helm
```bash
# Install the Helm chart
helm install todo-chatbot ./charts/todo-chatbot --set ingress.enabled=true
```

### 5. Verify Deployment
```bash
# Check if pods are running
kubectl get pods

# Check services
kubectl get services

# Wait for deployments to be ready
kubectl wait --for=condition=ready pod -l app=backend --timeout=300s
kubectl wait --for=condition=ready pod -l app=frontend --timeout=300s
```

### 6. Access the Application
```bash
# Get the frontend URL
minikube service todo-chatbot-frontend --url

# Or use the NodePort directly
minikube ip  # Note the IP address
# Then visit: http://<MINIKUBE_IP>:30080
```

## Quick Verification Commands

### Check Application Health
```bash
# Check all resources
kubectl get all

# Check pod logs
kubectl logs -l app=backend
kubectl logs -l app=frontend

# Test backend API
kubectl port-forward svc/todo-chatbot-backend 3000:3000 &
curl http://localhost:3000/api/health
```

### Scale Applications
```bash
# Scale backend to 3 replicas
kubectl scale deployment todo-chatbot-backend --replicas=3

# Scale frontend to 2 replicas
kubectl scale deployment todo-chatbot-frontend --replicas=2
```

## AI-Powered Operations (Optional)

If you have kubectl-ai installed, try these natural language commands:

```bash
# Scale deployment
kubectl-ai "scale backend deployment to 4 replicas"

# Check logs
kubectl-ai "show me the last 20 logs from the backend pods"

# Find issues
kubectl-ai "debug why the frontend pods are not starting"

# Resource optimization
kubectl-ai "optimize resource requests for the todo-chatbot deployments"
```

## Cleanup
```bash
# Uninstall the Helm release
helm uninstall todo-chatbot

# Stop Minikube
minikube stop

# Optionally delete the cluster
minikube delete
```

## Troubleshooting Shortcuts

### Common Issues
```bash
# Check if pods are running
kubectl get pods -A | grep todo

# Check service endpoints
kubectl get endpoints

# Describe problematic pods
kubectl describe pod -l app=backend

# Check events
kubectl get events --sort-by='.lastTimestamp'
```

### Quick Fixes
```bash
# Restart all pods
kubectl rollout restart deployment/todo-chatbot-backend
kubectl rollout restart deployment/todo-chatbot-frontend

# Check resource usage
kubectl top nodes
kubectl top pods
```

## Next Steps

1. **Customize Configuration**: Modify `charts/todo-chatbot/values.yaml` to adjust resource limits, replica counts, or other settings
2. **Enable Ingress**: Configure custom domain in values.yaml for production-like access
3. **Add Persistence**: Extend the chart to include database deployment for persistent todos
4. **Monitoring**: Add Prometheus and Grafana for metrics collection
5. **CI/CD**: Integrate with GitHub Actions for automated deployments

## Reference Commands

```bash
# List Helm releases
helm list

# Upgrade deployment
helm upgrade todo-chatbot ./charts/todo-chatbot

# Rollback deployment
helm rollback todo-chatbot

# Check Helm template
helm template todo-chatbot ./charts/todo-chatbot
```