#!/bin/bash

# Minikube setup and deployment script for Todo Chatbot application
# This script follows the requirements for Phase IV: Local Kubernetes Deployment

set -e  # Exit on any error

echo "🚀 Starting Minikube cluster..."
minikube start --driver=docker

echo "🐳 Setting Docker environment to Minikube..."
eval $(minikube docker-env)

echo "📦 Building backend Docker image..."
cd backend-express
docker build -t todo-backend:latest .
cd ..

echo "📦 Building frontend Docker image..."
cd frontend-vite
docker build -t todo-frontend:latest .
cd ..

echo "🔌 Enabling Minikube ingress addon..."
minikube addons enable ingress

echo "⎈ Installing Helm chart..."
helm install todo-chatbot ./charts/todo-chatbot --set ingress.enabled=true

echo "⏳ Waiting for deployments to be ready..."
kubectl wait --for=condition=ready pod -l app=backend --timeout=300s
kubectl wait --for=condition=ready pod -l app=frontend --timeout=300s

echo "✅ Deployment completed!"
echo ""
echo "📋 Access the application:"
echo "Frontend: http://$(minikube ip):30080"
echo "Backend: minikube service todo-chatbot-backend --url"
echo ""
echo "🔍 To verify deployment status:"
echo "kubectl get pods"
echo "kubectl get services"
echo "kubectl get deployments"
echo ""
echo "🧹 To cleanup when done:"
echo "helm uninstall todo-chatbot"
echo "minikube stop"