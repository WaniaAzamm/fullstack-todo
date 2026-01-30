# Research Document: Kubernetes Deployment for Todo Chatbot

## Application Architecture Understanding

### Current Application Structure
- **Backend**: Express.js application running on port 3000
  - API endpoints: `/api/todos` (CRUD operations), `/api/chat`, `/api/health`
  - In-memory storage for todos
  - Environment variables: `PORT` (defaults to 3000), `NODE_ENV`
  - Dependencies: express, cors, helmet, dotenv

- **Frontend**: Vite-based React application
  - Built as static files and served by nginx
  - Proxies API requests to backend via nginx configuration
  - Runs on port 80 in container
  - Communicates with backend through `/api` path

### Technology Stack Analysis

#### Docker Containerization
- **Backend**: Node.js 18-alpine base image with multi-stage build
- **Frontend**: Node.js 18-alpine for build stage, nginx:alpine for runtime
- Both use non-root users for security (UID 1001)
- Backend exposed on port 3000, frontend on port 80

#### Kubernetes Deployment
- **Orchestration**: Helm charts for packaging
- **Services**: ClusterIP for backend, NodePort for frontend
- **Configuration**: ConfigMap for shared settings
- **Ingress**: Optional ingress support

## Planning Summary

### 1. Clarify Assumptions & Gaps

**Assumptions Made:**
1. Backend runs on Node.js 18-alpine with port 3000 (confirmed in server.js)
2. Frontend builds to `/dist` directory and serves static files via nginx (confirmed in Dockerfile)
3. Frontend communicates with backend through API proxy in nginx (confirmed in nginx.conf)
4. Application uses in-memory storage (no persistent database needed for Phase IV)
5. Backend exposes `/api/health` endpoint for health checks (confirmed in server.js)
6. Both services need to communicate internally in Kubernetes (via service names)

**Missing Information Resolved:**
- Backend entrypoint: `npm start` (from package.json) - confirmed in Dockerfile
- Frontend build command: `npm run build` (from Dockerfile)
- Frontend proxy configuration: nginx.conf already handles `/api` proxy to backend-service:3000
- Environment variables: Backend needs NODE_ENV and PORT (handled in deployment)

### 2. Risk & Decision Points

**Risk 1: Image Loading in Minikube**
- Issue: Need to ensure Docker images are properly loaded in Minikube's container registry
- Decision: Use `eval $(minikube docker-env)` to build images directly in Minikube's Docker daemon
- Alternative: Use `minikube image load` (more complex)

**Risk 2: Service Communication**
- Issue: Frontend needs to reach backend via service name
- Decision: Use service name `todo-chatbot-backend` as configured in nginx.conf
- Verification: Nginx proxy already configured to `http://backend-service:3000`

**Risk 3: Port Availability**
- Issue: NodePort 30080 may conflict with other services
- Decision: Use the specified NodePort 30080 as per requirements
- Alternative: Use LoadBalancer or Ingress for local development

**Risk 4: Resource Limits on Minikube**
- Issue: Minikube may have limited resources for specified limits
- Decision: Use conservative resource requests/limits as specified in requirements
- Monitoring: Include health checks to catch resource issues

**Risk 5: AI Tool Availability**
- Issue: Gordon, kubectl-ai, Kagent may not be installed
- Decision: Provide both AI-powered and manual alternatives
- Documentation: Include fallback manual commands

### 3. AI Tool Strategy

**Gordon Usage:**
- "Containerize my Node.js Todo backend in ./backend-express with multi-stage build, non-root user, expose port 3000"
- "Create a multi-stage Dockerfile for my Vite React frontend, build to dist, serve with nginx, non-root, expose port 80"
- "Optimize my Docker images for production, add non-root user, reduce layers"

**kubectl-ai Usage:**
- "Generate Helm deployment for Node.js backend with 2 replicas, port 3000, resource limits CPU 500m mem 256Mi"
- "Create Kubernetes service for frontend with NodePort 30080 and backend with ClusterIP"
- "Debug why pods are failing in namespace todo-chatbot"

**Kagent Usage:**
- "Create full Helm chart for todo chatbot with frontend and backend deployments, services, and configmap"
- "Analyze the Kubernetes deployment and suggest performance optimizations"
- "Generate troubleshooting steps for common Kubernetes deployment issues"

### 4. Artifact Scope & Quality Gates

**Artifacts to Produce:**
1. Multi-stage Dockerfiles (already exist but need review)
2. Complete Helm chart with all templates
3. Deployment guide with verification steps
4. AI operations commands

**Quality Gates:**
- Security: Non-root containers, no privileged access
- Reproducibility: Deterministic builds, pinned base image versions
- Observability: Health checks, proper logging
- Resource Management: Proper requests/limits
- Best Practices: Proper labeling, liveness/readiness probes

### 5. High-Level Execution Plan

1. **Verify existing Dockerfiles** - Review and update if needed
2. **Validate Helm chart structure** - Ensure all required templates exist
3. **Test build process locally** - Confirm Docker builds work
4. **Start Minikube cluster** - Prepare environment
5. **Build and load images** - Into Minikube's registry
6. **Install Helm chart** - Deploy application
7. **Verify deployment** - Check all resources are running
8. **Access application** - Confirm frontend and API are working
9. **Document AI operations** - Create post-deployment commands

## Technology Decisions

### Docker Base Images
- **Backend**: node:18-alpine → Upgraded to node:20-alpine for better security
- **Frontend**: node:18-alpine (build) + nginx:alpine (runtime) → Maintained for consistency

### Kubernetes Resources
- **Backend Deployment**: 2 replicas, CPU requests 100m/limits 500m, Memory requests 128Mi/limits 256Mi
- **Frontend Deployment**: 1 replica, CPU requests 50m/limits 200m, Memory requests 64Mi/limits 128Mi
- **Services**: ClusterIP for backend, NodePort for frontend (30080)
- **ConfigMap**: Shared configuration including API endpoints

### Security Considerations
- Non-root users in containers (UID 1001)
- Minimal base images (alpine variants)
- No privileged containers
- Proper resource limits to prevent resource exhaustion