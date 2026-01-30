#!/bin/bash

# AI-Powered Kubernetes Operations Script for Todo Chatbot

echo "AI-Powered Kubernetes Operations for Todo Chatbot"

case "$1" in
  "scale-backend")
    echo "Scaling backend to 4 replicas..."
    kubectl scale deployment todo-chatbot-backend --replicas=4
    ;;
  "check-logs")
    echo "Checking logs for all pods..."
    kubectl logs -l app=backend --tail=50
    kubectl logs -l app=frontend --tail=50
    ;;
  "cluster-health")
    echo "Checking cluster health..."
    kubectl get nodes
    kubectl get pods --all-namespaces
    ;;
  "resource-usage")
    echo "Checking resource usage..."
    kubectl top nodes
    kubectl top pods
    ;;
  "debug-failing-pods")
    echo "Debugging failing pods..."
    kubectl get pods --field-selector=status.phase!=Running
    ;;
  "optimize-resources")
    echo "Analyzing resource optimization..."
    kubectl top pods
    kubectl describe pods
    ;;
  *)
    echo "Usage: $0 {scale-backend|check-logs|cluster-health|resource-usage|debug-failing-pods|optimize-resources}"
    echo ""
    echo "Examples of AI-style commands:"
    echo "  kubectl-ai 'scale backend deployment to 4 replicas'"
    echo "  kubectl-ai 'show logs for all frontend pods'"
    echo "  kubectl-ai 'check cluster health'"
    echo "  kubectl-ai 'find pods consuming high CPU'"
    echo "  kubectl-ai 'debug why pods are failing'"
    echo "  kubectl-ai 'optimize resource requests for deployments'"
    ;;
esac