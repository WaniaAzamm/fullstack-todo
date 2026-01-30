# Implementation Plan: Kubernetes Deployment

**Branch**: `1-kubernetes-deployment` | **Date**: 2026-01-30 | **Spec**: [specs/1-kubernetes-deployment/spec.md](../specs/1-kubernetes-deployment/spec.md)
**Input**: Feature specification from `/specs/1-kubernetes-deployment/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Deploy the Todo Chatbot application (frontend + backend) to a local Minikube cluster using Helm charts. The application consists of a Node.js/Express backend serving Todo API and chat functionality, and a React/Vite frontend served by nginx. Containerization uses multi-stage Docker builds with non-root users, and the Helm chart includes proper resource limits, health checks, and configuration management.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: Node.js 20-alpine (backend), Node.js 18-alpine (frontend build), nginx:alpine (frontend runtime)
**Primary Dependencies**: Express.js, CORS, Helmet (backend); React, Vite (frontend)
**Storage**: In-memory (for Phase IV - no persistent database)
**Testing**: N/A (deployment-focused feature)
**Target Platform**: Kubernetes v1.25+ with Minikube, Helm v3.10+
**Project Type**: Web (frontend + backend)
**Performance Goals**: Sub-500ms response times, 100 concurrent users
**Constraints**: Resource limits (backend: 500m CPU/256Mi memory, frontend: 200m CPU/128Mi memory), non-root containers
**Scale/Scope**: Single-cluster deployment with 2 backend replicas and 1 frontend replica

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

1. **CONTAINERIZATION_MANDATE**: All application components packaged as lightweight, portable containers using Docker - COMPLIANT
2. **KUBERNETES_NATIVE_DEPLOYMENT**: Infrastructure provisioning and application deployment utilizing Kubernetes orchestration with Helm charts - COMPLIANT
3. **DEPENDENCY_ISOLATION**: Each application component maintains clear separation of concerns with well-defined interfaces - COMPLIANT
4. **SECURITY_FIRST_ARCHITECTURE**: Security considerations integrated from initial design with least-privilege access controls and non-root containers - COMPLIANT
5. **MONITORING_OBSERVABILITY**: Comprehensive logging, metrics collection, and health checks implemented - PARTIALLY COMPLIANT (basic health checks implemented)
6. **REPRODUCIBLE_ENVIRONMENTS**: Development, testing, and production environments identical through Infrastructure as Code - COMPLIANT
7. **DOCUMENTATION_REQUIREMENT**: Architectural decisions, deployment procedures, and operational procedures documented - COMPLIANT
8. **Technology Access Policy**: Containerization (Docker), Kubernetes orchestration, and Helm charts allowed starting Phase IV - COMPLIANT

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
backend-express/
├── server.js
├── package.json
├── Dockerfile
└── [other backend files]

frontend-vite/
├── src/
├── index.html
├── package.json
├── vite.config.js
├── nginx.conf
├── Dockerfile
└── [other frontend files]

charts/todo-chatbot/
├── Chart.yaml
├── values.yaml
├── templates/
│   ├── _helpers.tpl
│   ├── deployment-backend.yaml
│   ├── deployment-frontend.yaml
│   ├── service.yaml
│   ├── configmap.yaml
│   └── ingress.yaml
└── [other chart files]
```

**Structure Decision**: Web application with separate backend and frontend components deployed to Kubernetes. Backend (Node.js/Express) and frontend (React/Vite) are containerized separately and deployed via Helm chart to Minikube cluster.

## Planning Summary

This plan covers the Phase IV Local Kubernetes Deployment of the Todo Chatbot application. The approach involves containerizing both frontend and backend components using multi-stage Docker builds with non-root users, then deploying them to a local Minikube cluster using a Helm chart. The deployment includes proper resource limits, health checks, and configuration management. We'll use AI tools like Gordon for Docker operations, kubectl-ai and Kagent for Kubernetes operations to enhance productivity and streamline deployment tasks.

## Section 1: Containerization

### Backend Dockerfile (Multi-stage, Production-ready)
```Dockerfile
# Use Node.js 20 Alpine as base image for better security
FROM node:20-alpine AS base

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies with production flag
RUN npm ci --only=production

# Copy application code
COPY . .

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

# Change ownership to non-root user
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
```

### Frontend Dockerfile (Multi-stage with Nginx)
```Dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Build the application
RUN npm run build

# Runtime stage
FROM nginx:alpine AS runtime

# Create non-root user
RUN addgroup -g 1001 -S nginx && \
    adduser -S nginx -u 1001

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Change ownership to non-root user
RUN chown -R nginx:nginx /usr/share/nginx/html /etc/nginx/conf.d

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

### Gordon Prompt Suggestions
1. `"docker ai 'create a multi-stage Dockerfile for my Node.js Todo backend, use node:20-alpine, install production deps only, create non-root user, expose port 3000, optimize for size'"
2. `"docker ai 'optimize my existing Dockerfile for production, add non-root user, reduce layers, improve caching'"
3. `"docker ai 'create a multi-stage Dockerfile for my Vite React frontend, build stage with node:20-alpine, runtime with nginx:alpine, serve static files, expose port 80, use non-root user'"
4. `"docker ai 'add security improvements to my Dockerfile, use non-root user, reduce attack surface, scan for vulnerabilities'"

### Manual Build & Minikube Load Commands
```bash
# Set Docker environment to Minikube
eval $(minikube docker-env)

# Build backend image
cd backend-express
docker build -t todo-backend:latest .

# Build frontend image
cd ../frontend-vite
docker build -t todo-frontend:latest .

# Return to project root
cd ..

# Verify images were built
docker images | grep todo-
```

## Section 2: Helm Chart

### Chart.yaml
```yaml
apiVersion: v2
name: todo-chatbot
description: A Helm chart for deploying the Todo Chatbot application
type: application
version: 0.1.0
appVersion: "1.0.0"
```

### values.yaml
```yaml
# Default values for todo-chatbot

# Backend configuration
backend:
  replicaCount: 2
  image:
    repository: todo-backend
    tag: latest
    pullPolicy: IfNotPresent
  service:
    type: ClusterIP
    port: 3000
  resources:
    limits:
      cpu: 500m
      memory: 256Mi
    requests:
      cpu: 100m
      memory: 128Mi
  env:
    NODE_ENV: production
    PORT: "3000"
  healthCheck:
    enabled: true
    initialDelaySeconds: 30
    periodSeconds: 10

# Frontend configuration
frontend:
  replicaCount: 1
  image:
    repository: todo-frontend
    tag: latest
    pullPolicy: IfNotPresent
  service:
    type: NodePort
    port: 80
    nodePort: 30080
  resources:
    limits:
      cpu: 200m
      memory: 128Mi
    requests:
      cpu: 50m
      memory: 64Mi

# ConfigMap configuration
config:
  apiEndpoint: "/api/todos"
  backendServiceUrl: "http://todo-chatbot-backend:3000"

# Ingress configuration (optional)
ingress:
  enabled: false
  className: ""
  annotations: {}
    # kubernetes.io/ingress.class: nginx
    # kubernetes.io/tls-acme: "true"
  hosts:
    - host: todo.local
      paths:
        - path: /
          pathType: Prefix
        - path: /api
          pathType: Prefix
  tls: []
  #  - secretName: todo-tls
  #    hosts:
  #      - todo.local
```

### templates/deployment-backend.yaml
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "todo-chatbot.backend.fullname" . }}
  labels:
    {{- include "todo-chatbot.labels" . | nindent 4 }}
    app: backend
spec:
  replicas: {{ .Values.backend.replicaCount }}
  selector:
    matchLabels:
      {{- include "todo-chatbot.selectorLabels" . | nindent 6 }}
      app: backend
  template:
    metadata:
      labels:
        {{- include "todo-chatbot.selectorLabels" . | nindent 8 }}
        app: backend
    spec:
      containers:
        - name: backend
          image: "{{ .Values.backend.image.repository }}:{{ .Values.backend.image.tag }}"
          imagePullPolicy: {{ .Values.backend.image.pullPolicy }}
          ports:
            - containerPort: 3000
              name: http
          env:
            - name: NODE_ENV
              value: {{ .Values.backend.env.NODE_ENV | quote }}
            - name: PORT
              value: {{ .Values.backend.env.PORT | quote }}
          resources:
            {{- toYaml .Values.backend.resources | nindent 12 }}
          {{- if .Values.backend.healthCheck.enabled }}
          livenessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: {{ .Values.backend.healthCheck.initialDelaySeconds }}
            periodSeconds: {{ .Values.backend.healthCheck.periodSeconds }}
          readinessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 5
          {{- end }}
---
apiVersion: v1
kind: Service
metadata:
  name: {{ include "todo-chatbot.backend.fullname" . }}
  labels:
    {{- include "todo-chatbot.labels" . | nindent 4 }}
    app: backend
spec:
  type: {{ .Values.backend.service.type }}
  ports:
    - port: {{ .Values.backend.service.port }}
      targetPort: 3000
      protocol: TCP
      name: http
  selector:
    {{- include "todo-chatbot.selectorLabels" . | nindent 4 }}
    app: backend
```

### templates/deployment-frontend.yaml
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "todo-chatbot.frontend.fullname" . }}
  labels:
    {{- include "todo-chatbot.labels" . | nindent 4 }}
    app: frontend
spec:
  replicas: {{ .Values.frontend.replicaCount }}
  selector:
    matchLabels:
      {{- include "todo-chatbot.selectorLabels" . | nindent 6 }}
      app: frontend
  template:
    metadata:
      labels:
        {{- include "todo-chatbot.selectorLabels" . | nindent 8 }}
        app: frontend
    spec:
      containers:
        - name: frontend
          image: "{{ .Values.frontend.image.repository }}:{{ .Values.frontend.image.tag }}"
          imagePullPolicy: {{ .Values.frontend.image.pullPolicy }}
          ports:
            - containerPort: 80
              name: http
          resources:
            {{- toYaml .Values.frontend.resources | nindent 12 }}
---
apiVersion: v1
kind: Service
metadata:
  name: {{ include "todo-chatbot.frontend.fullname" . }}
  labels:
    {{- include "todo-chatbot.labels" . | nindent 4 }}
    app: frontend
spec:
  type: {{ .Values.frontend.service.type }}
  ports:
    - port: {{ .Values.frontend.service.port }}
      targetPort: 80
      nodePort: {{ .Values.frontend.service.nodePort }}
      protocol: TCP
      name: http
  selector:
    {{- include "todo-chatbot.selectorLabels" . | nindent 4 }}
    app: frontend
```

### templates/service.yaml
```yaml
# This file is combined with deployment templates for clarity
# The services are already included in the deployment files above
```

### templates/configmap.yaml
```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: {{ include "todo-chatbot.fullname" . }}-config
  labels:
    {{- include "todo-chatbot.labels" . | nindent 4 }}
data:
  API_ENDPOINT: {{ .Values.config.apiEndpoint | quote }}
  BACKEND_SERVICE_URL: {{ .Values.config.backendServiceUrl | quote }}
```

### templates/ingress.yaml
```yaml
{{- if .Values.ingress.enabled -}}
{{- $fullName := include "todo-chatbot.fullname" . -}}
{{- $svcPort := .Values.frontend.service.port -}}
{{- if and .Values.ingress.className (not (semverCompare ">=1.18-0" .Capabilities.KubeVersion.GitVersion)) }}
apiVersion: networking.k8s.io/v1beta1
{{- else if semverCompare ">=1.19-0" .Capabilities.KubeVersion.GitVersion }}
apiVersion: networking.k8s.io/v1
{{- else if semverCompare ">=1.18-0" .Capabilities.KubeVersion.GitVersion }}
apiVersion: networking.k8s.io/v1beta1
{{- else }}
apiVersion: extensions/v1beta1
{{- end }}
kind: Ingress
metadata:
  name: {{ $fullName }}
  labels:
    {{- include "todo-chatbot.labels" . | nindent 4 }}
  {{- with .Values.ingress.annotations }}
  annotations:
    {{- toYaml . | nindent 4 }}
  {{- end }}
spec:
  {{- if and .Values.ingress.className (semverCompare ">=1.18-0" .Capabilities.KubeVersion.GitVersion) }}
  ingressClassName: {{ .Values.ingress.className }}
  {{- end }}
  rules:
    {{- range .Values.ingress.hosts }}
    - host: {{ .host | quote }}
      http:
        paths:
          {{- range .paths }}
          - path: {{ .path }}
            {{- if and .pathType (semverCompare ">=1.18-0" $.Capabilities.KubeVersion.GitVersion) }}
            pathType: {{ .pathType }}
            {{- end }}
            backend:
              {{- if semverCompare ">=1.19-0" $.Capabilities.KubeVersion.GitVersion }}
              service:
                name: {{ $fullName }}-frontend
                port:
                  number: {{ $svcPort }}
              {{- else }}
              serviceName: {{ $fullName }}-frontend
              servicePort: {{ $svcPort }}
              {{- end }}
          {{- end }}
    {{- end }}
  {{- with .Values.ingress.tls }}
  tls:
    {{- range . }}
    - hosts:
        {{- range .hosts }}
        - {{ . | quote }}
        {{- end }}
      secretName: {{ .secretName }}
    {{- end }}
  {{- end }}
{{- end }}
```

### kubectl-ai & Kagent Prompt Suggestions
1. `kubectl-ai "generate Helm deployment for Node.js backend with 2 replicas, port 3000, resources limits CPU 500m mem 256Mi"`
2. `kubectl-ai "create Kubernetes service for frontend with NodePort 30080 and backend with ClusterIP"`
3. `kubectl-ai "debug why pods are failing in namespace todo-chatbot"`
4. `kagent "create full Helm chart for todo chatbot with frontend and backend deployments, services, and configmap"`
5. `kagent "analyze the Kubernetes deployment and suggest performance optimizations"`
6. `kubectl-ai "scale backend deployment to 4 replicas"`

## Section 3: Step-by-Step Deployment Guide

1. **Start Minikube cluster:**
```bash
minikube start --driver=docker
```

2. **Set Docker environment to Minikube:**
```bash
eval $(minikube docker-env)
```

3. **Build Docker images into Minikube registry:**
```bash
# Build backend image
cd backend-express
docker build -t todo-backend:latest .
cd ..

# Build frontend image
cd frontend-vite
docker build -t todo-frontend:latest .
cd ..
```

4. **Enable Minikube ingress addon (optional but recommended):**
```bash
minikube addons enable ingress
```

5. **Install Helm chart:**
```bash
helm install todo-chatbot ./charts/todo-chatbot --set ingress.enabled=true
```

6. **Verify deployment:**
```bash
# Check all resources
kubectl get all

# Check pod status
kubectl get pods

# Wait for deployments to be ready
kubectl wait --for=condition=ready pod -l app=backend --timeout=300s
kubectl wait --for=condition=ready pod -l app=frontend --timeout=300s
```

7. **Access the application:**
```bash
# Get frontend URL
minikube service todo-chatbot-frontend --url

# Or access via NodePort
minikube ip  # Get the IP address
# Visit: http://<MINIKUBE_IP>:30080
```

8. **Troubleshooting examples with kubectl-ai/kagent:**
```bash
# Debug pod failures
kubectl-ai "debug pod failures in todo-chatbot namespace"

# Check logs
kubectl-ai "show logs for all backend pods in todo namespace"

# Find resource issues
kubectl-ai "find pods consuming high CPU in todo-chatbot namespace"

# Analyze deployment
kagent "analyze cluster health and suggest fixes for todo-chatbot namespace"
```

## Section 4: Post-Deployment AI Operations

Here are 7-10 realistic, useful natural-language commands for kubectl-ai and kagent:

1. `kubectl-ai "scale backend deployment to 4 replicas"`
2. `kubectl-ai "show logs for all frontend pods in the last 10 minutes"`
3. `kubectl-ai "check why backend pods are restarting frequently"`
4. `kubectl-ai "find pods consuming high CPU or memory in todo-chatbot namespace"`
5. `kubectl-ai "restart all pods in todo-chatbot namespace"`
6. `kubectl-ai "debug why frontend can't connect to backend service"`
7. `kubectl-ai "optimize resource requests for all deployments in todo namespace"`
8. `kubectl-ai "check the health status of all deployments"`
9. `kagent "analyze cluster health and suggest fixes for todo-chatbot namespace"`
10. `kagent "monitor resource usage across all todo-chatbot deployments"`

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
