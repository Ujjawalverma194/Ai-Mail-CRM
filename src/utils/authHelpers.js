/**
 * Auth Helpers
 * Note: These are utility wrappers. Actual auth state is managed by AuthContext.
 */

// Check if a user has a specific role
export const hasRole = (user, roleOrRoles) => {
  if (!user || !user.role) return false;
  
  if (Array.isArray(roleOrRoles)) {
    return roleOrRoles.includes(user.role);
  }
  return user.role === roleOrRoles;
};

// Check if a user has a specific permission
export const hasPermission = (user, requiredPermission) => {
  if (!user || !user.permissions) return false;
  
  // Admins might automatically have all permissions
  if (user.role === 'ADMIN') return true;

  if (Array.isArray(requiredPermission)) {
    return requiredPermission.some(perm => user.permissions.includes(perm));
  }
  
  return user.permissions.includes(requiredPermission);
};

// Helper for JWT decoding (placeholder)
export const decodeToken = (token) => {
  try {
    // In production, use jwt-decode library
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};
