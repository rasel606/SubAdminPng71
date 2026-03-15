/**
 * Advanced Auth Context & Provider
 * Comprehensive authentication management with role-based access control
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/apiService';

// Create context
const AuthContext = createContext(null);

// Auth Provider Component
export const AdvancedAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        
        if (!token) {
          setLoading(false);
          return;
        }

        // Verify token with backend
        const response = await apiService.auth.checkAuth();
        
        if (response.authenticated && response.user) {
          setUser(response.user);
          setUserType(response.user.type);
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('authToken');
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Auth check failed:', err);
        localStorage.removeItem('authToken');
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Listen for unauthorized events
  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('unauthorized', handleUnauthorized);
    return () => window.removeEventListener('unauthorized', handleUnauthorized);
  }, []);

  /**
   * Register new user
   */
  const register = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.auth.register(userData);
      
      if (response.token) {
        apiService.setToken(response.token);
        setUser(response.user);
        setUserType(response.user?.type || 'user');
        setIsAuthenticated(true);
      }
      
      return response;
    } catch (err) {
      const errorMessage = err.data?.message || err.message;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Login user
   */
  const login = useCallback(async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.auth.login(credentials);
      
      if (response.token) {
        apiService.setToken(response.token);
        setUser(response.user);
        setUserType(response.user?.type || 'user');
        setIsAuthenticated(true);
      }
      
      return response;
    } catch (err) {
      const errorMessage = err.data?.message || err.message;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Affiliate login
   */
  const affiliateLogin = useCallback(async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.auth.affiliateLogin(credentials);
      
      if (response.token) {
        apiService.setToken(response.token);
        setUser(response.user);
        setUserType('affiliate');
        setIsAuthenticated(true);
      }
      
      return response;
    } catch (err) {
      const errorMessage = err.data?.message || err.message;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Agent login
   */
  const agentLogin = useCallback(async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.auth.agentLogin(credentials);
      
      if (response.token) {
        apiService.setToken(response.token);
        setUser(response.user);
        setUserType('agent');
        setIsAuthenticated(true);
      }
      
      return response;
    } catch (err) {
      const errorMessage = err.data?.message || err.message;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(async () => {
    try {
      await apiService.auth.logout().catch(() => {}); // Ignore errors
    } catch (err) {
      console.error('Logout API error:', err);
    } finally {
      apiService.clearToken();
      setUser(null);
      setUserType(null);
      setIsAuthenticated(false);
      setError(null);
    }
  }, []);

  /**
   * Update user profile
   */
  const updateProfile = useCallback(async (profileData) => {
    try {
      const response = await apiService.user.updateProfile(profileData);
      setUser(response.user);
      return response;
    } catch (err) {
      setError(err.data?.message || err.message);
      throw err;
    }
  }, []);

  /**
   * Refresh token
   */
  const refreshToken = useCallback(async () => {
    try {
      const response = await apiService.auth.refreshToken();
      
      if (response.token) {
        apiService.setToken(response.token);
      }
      
      return response;
    } catch (err) {
      console.error('Token refresh failed:', err);
      await logout();
      throw err;
    }
  }, [logout]);

  /**
   * Check if user has specific role
   */
  const hasRole = useCallback((role) => {
    return userType === role;
  }, [userType]);

  /**
   * Check if user has any of the specified roles
   */
  const hasAnyRole = useCallback((roles) => {
    return roles.includes(userType);
  }, [userType]);

  /**
   * Check if user is verified
   */
  const isVerified = useCallback(() => {
    if (!user) return false;
    
    if (userType === 'user') {
      return user.isVerified?.email || user.isVerified?.phone || user.apiVerified;
    } else if (userType === 'affiliate') {
      return user.isVerified || user.status === 'approved';
    } else if (userType === 'agent') {
      return user.isVerified || user.status === 'active';
    }
    
    return true;
  }, [user, userType]);

  /**
   * Check if user is active
   */
  const isActive = useCallback(() => {
    if (!user) return false;
    return user.isActive !== false && user.status !== 'inactive';
  }, [user]);

  // Value object for context
  const value = {
    // State
    user,
    userType,
    loading,
    error,
    isAuthenticated,

    // Auth methods
    register,
    login,
    affiliateLogin,
    agentLogin,
    logout,
    refreshToken,
    updateProfile,

    // Check methods
    hasRole,
    hasAnyRole,
    isVerified,
    isActive,

    // Utility
    setError,
    clearError: () => setError(null)
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook to use Auth Context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AdvancedAuthProvider');
  }
  
  return context;
};

/**
 * Hook for user data
 */
export const useUser = () => {
  const { user, userType, isAuthenticated } = useAuth();
  
  return {
    user,
    userType,
    isAuthenticated,
    userId: user?._id || user?.userId,
    userName: user?.name || user?.email,
    userEmail: user?.email
  };
};

/**
 * Hook for auth status
 */
export const useAuthStatus = () => {
  const { loading, error, isAuthenticated, isVerified, isActive } = useAuth();
  
  return {
    loading,
    error,
    isAuthenticated,
    isVerified: isVerified(),
    isActive: isActive(),
    isReady: !loading && isAuthenticated,
    canAccess: !loading && isAuthenticated && isVerified() && isActive()
  };
};

/**
 * Hook for role checking
 */
export const useRole = () => {
  const { userType, hasRole, hasAnyRole } = useAuth();
  
  return {
    userType,
    isAdmin: hasRole('admin'),
    isSubAdmin: hasRole('subadmin'),
    isAgent: hasRole('agent'),
    isAffiliate: hasRole('affiliate'),
    isUser: hasRole('user'),
    hasRole,
    hasAnyRole
  };
};

export default AuthContext;
