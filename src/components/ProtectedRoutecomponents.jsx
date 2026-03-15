/**
 * Protected Route Components
 * Implements route protection based on authentication and authorization
 */

import React, { Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, useRole, useAuthStatus } from '../context/AdvancedAuthContext';

/**
 * Loading Component - shown while auth is checking
 */
const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '18px'
  }}>
    <div>Loading...</div>
  </div>
);

/**
 * Unauthorized Component - shown when user lacks permission
 */
const UnauthorizedComponent = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    flexDirection: 'column'
  }}>
    <h1>Access Denied</h1>
    <p>You don't have permission to access this page.</p>
  </div>
);

/**
 * Public Route - accessible to all
 */
export const PublicRoute = ({ element }) => {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingFallback />;
  }

  return element;
};

/**
 * Protected Route - requires authentication
 */
export const ProtectedRoute = ({ element }) => {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return element;
};

/**
 * Verified Route - requires authentication and verification
 */
export const VerifiedRoute = ({ element }) => {
  const { loading, isAuthenticated } = useAuth();
  const { isVerified, isActive } = useAuthStatus();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isVerified) {
    return <Navigate to="/verify" replace />;
  }

  if (!isActive) {
    return <UnauthorizedComponent />;
  }

  return element;
};

/**
 * Role-based Protected Route
 * @param {string | string[]} allowedRoles - role(s) allowed to access
 */
export const RoleBasedRoute = ({ element, allowedRoles }) => {
  const { loading, isAuthenticated } = useAuth();
  const { hasAnyRole } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!hasAnyRole(roles)) {
    return <UnauthorizedComponent />;
  }

  return element;
};

/**
 * Admin Route - admin access only
 */
export const AdminRoute = ({ element }) => {
  const { loading } = useAuth();
  const { isAdmin } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

/**
 * SubAdmin Route - subadmin and admin access
 */
export const SubAdminRoute = ({ element }) => {
  const { loading } = useAuth();
  const { isSubAdmin, isAdmin } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isSubAdmin && !isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

/**
 * Agent Route - agent access and above
 */
export const AgentRoute = ({ element }) => {
  const { loading } = useAuth();
  const { hasAnyRole } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!hasAnyRole(['agent', 'subadmin', 'admin'])) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

/**
 * Affiliate Route - affiliate access and above
 */
export const AffiliateRoute = ({ element }) => {
  const { loading } = useAuth();
  const { hasAnyRole } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!hasAnyRole(['affiliate', 'subadmin', 'admin'])) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

/**
 * User Route - regular user access
 */
export const UserRoute = ({ element }) => {
  const { loading } = useAuth();
  const { isUser } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isUser) {
    return <Navigate to="/login" replace />;
  }

  return element;
};

/**
 * Multi-role route - allows multiple specific roles
 */
export const MultiRoleRoute = ({ element, roles }) => {
  const { loading } = useAuth();
  const { hasAnyRole } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!hasAnyRole(roles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

/**
 * Optional Auth Route - works with or without auth
 */
export const OptionalAuthRoute = ({ element }) => {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingFallback />;
  }

  return element;
};

/**
 * Route protection wrapper with custom requirement
 */
export const ConditionalRoute = ({ element, condition, fallback = <Navigate to="/login" replace /> }) => {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!condition) {
    return fallback;
  }

  return element;
};

/**
 * Lazy loaded route with suspense
 */
export const LazyRoute = ({ Component, fallback = <LoadingFallback />, ...props }) => (
  <Suspense fallback={fallback}>
    <Component {...props} />
  </Suspense>
);

/**
 * Guest Route - only for non-authenticated users
 * Used for login, register pages
 */
export const GuestRoute = ({ element }) => {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <LoadingFallback />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return element;
};

/**
 * Staff Route - for staff members (admin, subadmin, agent)
 */
export const StaffRoute = ({ element }) => {
  const { loading } = useAuth();
  const { hasAnyRole } = useRole();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!hasAnyRole(['admin', 'subadmin', 'agent', 'affiliate'])) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

/**
 * HOC for wrapping components with protected route logic
 */
export const withProtectedRoute = (Component, allowedRoles = null) => {
  if (allowedRoles) {
    return (props) => (
      <RoleBasedRoute
        element={<Component {...props} />}
        allowedRoles={allowedRoles}
      />
    );
  }

  return (props) => (
    <ProtectedRoute element={<Component {...props} />} />
  );
};

/**
 * HOC for wrapping components with verification
 */
export const withVerifiedRoute = (Component) => {
  return (props) => (
    <VerifiedRoute element={<Component {...props} />} />
  );
};

/**
 * HOC for wrapping components with role requirement
 */
export const withRoleRequirement = (Component, roles) => {
  return (props) => (
    <RoleBasedRoute
      element={<Component {...props} />}
      allowedRoles={roles}
    />
  );
};

export default {
  PublicRoute,
  ProtectedRoute,
  VerifiedRoute,
  RoleBasedRoute,
  AdminRoute,
  SubAdminRoute,
  AgentRoute,
  AffiliateRoute,
  UserRoute,
  MultiRoleRoute,
  OptionalAuthRoute,
  ConditionalRoute,
  LazyRoute,
  GuestRoute,
  StaffRoute,
  withProtectedRoute,
  withVerifiedRoute,
  withRoleRequirement
};
