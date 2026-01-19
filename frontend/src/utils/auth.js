/**
 * Authentication utilities for the Todo application.
 * Handles auth state management and protected route logic.
 */

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  return !!token;
};

// Get user data from localStorage
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

// Get auth token
export const getToken = () => {
  return localStorage.getItem('token');
};

// Clear auth data
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Get user ID
export const getUserId = () => {
  const user = getUser();
  return user ? user.id : null;
};

// Middleware for protected routes (would be used in Next.js API routes or custom App component)
export const withAuth = (WrappedComponent) => {
  // This would typically be used with Next.js custom App or middleware
  // For now, it's a placeholder for the concept
  return WrappedComponent;
};