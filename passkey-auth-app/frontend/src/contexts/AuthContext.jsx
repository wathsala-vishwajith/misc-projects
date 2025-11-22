/**
 * Authentication Context
 *
 * Provides authentication state and methods throughout the application.
 * Uses React Context API to share auth state across components.
 *
 * Features:
 * - Tracks authentication status
 * - Stores current user info
 * - Provides login/logout/register methods
 * - Checks auth status on mount
 */
import React, { createContext, useState, useContext, useEffect } from 'react';
import { authApi } from '../services/api';

// Create context
const AuthContext = createContext(null);

/**
 * Auth Provider Component
 *
 * Wraps the application and provides auth state to all children.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  /**
   * Check authentication status
   *
   * Called on mount and after login/logout to sync auth state.
   */
  const checkAuthStatus = async () => {
    try {
      const response = await authApi.checkStatus();

      if (response.data.success && response.data.data) {
        setUser(response.data.data);
        setAuthenticated(true);
      } else {
        setUser(null);
        setAuthenticated(false);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setUser(null);
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Set authenticated user
   *
   * @param {Object} userData - User information
   */
  const setAuthenticatedUser = (userData) => {
    setUser(userData);
    setAuthenticated(true);
  };

  /**
   * Logout user
   *
   * Clears auth state and calls logout API.
   */
  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setAuthenticated(false);
    }
  };

  // Check auth status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Context value provided to children
  const value = {
    user,
    authenticated,
    loading,
    setAuthenticatedUser,
    logout,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * useAuth Hook
 *
 * Custom hook to access auth context.
 * Must be used within AuthProvider.
 *
 * @returns {Object} - Auth context value
 * @throws {Error} - If used outside AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

export default AuthContext;
