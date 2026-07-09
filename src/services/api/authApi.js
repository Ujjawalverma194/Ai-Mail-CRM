import { api, useMockApi } from './apiClient';

// --- MOCK DATA ---
const mockUser = {
  id: 'usr_1',
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  role: 'ADMIN',
  organizationId: 'org_1',
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const authApi = {
  /**
   * Login user
   * @param {Object} credentials { email, password }
   */
  login: async (credentials) => {
    if (useMockApi) {
      await delay(800);
      if (credentials.email === 'admin@example.com' && credentials.password === 'password') {
        return {
          success: true,
          data: {
            user: mockUser,
            accessToken: 'mock_jwt_access_token',
            refreshToken: 'mock_jwt_refresh_token'
          }
        };
      }
      return Promise.reject({ status: 401, message: 'Invalid credentials', code: 'UNAUTHORIZED' });
    }
    return api.post('/auth/login', credentials);
  },

  /**
   * Register user
   * @param {Object} userData { email, password, firstName, lastName }
   */
  register: async (userData) => {
    if (useMockApi) {
      await delay(1000);
      return { success: true, data: { userId: 'usr_2' } };
    }
    return api.post('/auth/register', userData);
  },

  /**
   * Verify OTP
   * @param {Object} payload { email, otp }
   */
  verifyOtp: async (payload) => {
    if (useMockApi) {
      await delay(600);
      return { success: true, message: 'Email verified successfully' };
    }
    return api.post('/auth/verify-otp', payload);
  },

  /**
   * Logout user
   */
  logout: async () => {
    if (useMockApi) {
      await delay(400);
      return { success: true };
    }
    return api.post('/auth/logout');
  },
  
  /**
   * Get current authenticated user profile
   */
  getCurrentUser: async () => {
    if (useMockApi) {
      await delay(300);
      return { success: true, data: mockUser };
    }
    return api.get('/auth/me');
  }
};
