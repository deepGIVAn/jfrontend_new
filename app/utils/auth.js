import { useSelector, useDispatch } from 'react-redux';
import { 
  login as loginAction, 
  logout as logoutAction,
  updateProfile,
  updateToken,
  selectIsAuthenticated,
  selectAuthUser,
  selectUserRole,
  selectUserToken
} from '../store/slices/authUserSlice';

/**
 * Custom hook for authentication operations
 * @returns {Object} Authentication methods and state
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const authUser = useSelector(selectAuthUser);
  const userRole = useSelector(selectUserRole);
  const token = useSelector(selectUserToken);

  /**
   * Login user and store authentication data
   * @param {Object} userData - User data including userId, name, email, phone, role, token
   */
  const login = (userData) => {
    dispatch(loginAction(userData));
  };

  /**
   * Logout user and clear authentication data
   */
  const logout = () => {
    dispatch(logoutAction());
  };

  /**
   * Update user profile information
   * @param {Object} profileData - Profile data to update (name, email, phone)
   */
  const updateUserProfile = (profileData) => {
    dispatch(updateProfile(profileData));
  };

  /**
   * Update authentication token
   * @param {string} newToken - New authentication token
   */
  const updateAuthToken = (newToken) => {
    dispatch(updateToken(newToken));
  };

  return {
    isAuthenticated,
    user: authUser,
    userRole,
    token,
    login,
    logout,
    updateUserProfile,
    updateAuthToken
  };
};

/**
 * Check if user has required role
 * @param {string} requiredRole - Role required for access
 * @param {string} userRole - Current user's role
 * @returns {boolean} Whether user has required role
 */
export const hasRole = (requiredRole, userRole) => {
  if (!userRole) return false;
  
  // Define role hierarchy if needed
  const roles = {
    'admin': 3,
    'manager': 2,
    'user': 1
  };
  
  // If using role hierarchy
  if (roles[userRole] && roles[requiredRole]) {
    return roles[userRole] >= roles[requiredRole];
  }
  
  // Simple equality check
  return userRole === requiredRole;
};

/**
 * Format user data for consistent structure
 * @param {Object} userData - Raw user data from API
 * @returns {Object} Formatted user data
 */
export const formatUserData = (userData) => {
  return {
    userId: userData.id || userData.userId || null,
    name: userData.name || userData.fullName || null,
    email: userData.email || null,
    phone: userData.phone || userData.phoneNumber || null,
    role: userData.role || 'user',
    token: userData.token || userData.accessToken || null
  };
};
