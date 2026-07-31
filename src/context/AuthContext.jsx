import React, { createContext, useState, useEffect, useContext, useMemo, useCallback } from 'react';
import { authApi } from '../services/api/authApi';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load user on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('accessToken');
      const authTimestamp = localStorage.getItem('authTimestamp');
      
      // Check if session has expired (e.g., 1 hour = 3600000 ms)
      const SESSION_TIMEOUT = 3600000;
      const isExpired = authTimestamp && (Date.now() - parseInt(authTimestamp, 10)) > SESSION_TIMEOUT;

      if (token && !isExpired) {
        try {
          const res = await authApi.getCurrentUser();
          setUser(res.data);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Invalid session', error);
          logout();
        } finally {
          setIsLoading(false);
        }
      } else {
        if (isExpired) {
          console.log('Session expired, logging out');
          logout();
        } else {
          setIsLoading(false);
        }
      }
    };

    loadUser();
  }, []);

  // Login Method
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      const res = await authApi.login({ email, password });
      
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('authTimestamp', Date.now().toString());
      if (res.data.refreshToken) {
        localStorage.setItem('refreshToken', res.data.refreshToken);
      }
      
      setUser(res.data.user);
      setIsAuthenticated(true);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Logout Method
  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch (e) {
      // Ignore network errors on logout, we still want to clear local state
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('authTimestamp');
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  // Memoize the context value to prevent unnecessary re-renders in consumers
  const value = useMemo(() => ({
    user,
    isAuthenticated,
    isLoading,
    login,
    logout
  }), [user, isAuthenticated, isLoading, login, logout]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};