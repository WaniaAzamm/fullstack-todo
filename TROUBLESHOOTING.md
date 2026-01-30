# Troubleshooting Guide for Kubernetes Deployment

## Common Issues and Solutions

### 1. Pod Failures
```bash
# Check why pods are failing
kubectl-ai "debug pod failures in todo-chatbot"

# Check logs for all pods
kubectl-ai "show logs for all pods in todo-chatbot namespace"

# Check resource usage
kubectl-ai "find pods consuming high CPU or memory in todo-chatbot"
```

### 2. Service Connectivity Issues
```bash
# Check service status
kubectl-ai "check why frontend service is not accessible"

# Debug network connectivity
kubectl-ai "analyze network connectivity between frontend and backend pods"
```

### 3. Deployment Scaling Issues
```bash
# Scale deployments
kubectl-ai "scale backend deployment to 3 replicas"

# Check deployment status
kubectl-ai "check deployment status for todo-chatbot frontend"
```

### 4. Resource Optimization
```bash
# Optimize resources
kubectl-ai "suggest resource optimization for todo-chatbot deployments"

# Check resource limits
kubectl-ai "find deployments exceeding resource limits in todo-chatbot"
```

## Kagent Examples

```bash
# Analyze cluster health
kagent "analyze cluster health and suggest fixes for todo-chatbot namespace"

# Generate scaling strategy
kagent "generate scaling strategy for high traffic in todo-chatbot"

# Monitor resource usage
kagent "monitor resource usage across all todo-chatbot deployments"

# Troubleshoot network issues
kagent "troubleshoot network connectivity between frontend and backend in todo-chatbot"
```