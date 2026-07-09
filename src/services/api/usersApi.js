import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockUsers = [
  { id: 'usr_1', email: 'admin@example.com', role: 'ADMIN' },
  { id: 'usr_2', email: 'user@example.com', role: 'MARKETING_MANAGER' }
];

export const usersApi = {
  getUsers: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(600);
      return { success: true, data: mockUsers, meta: { currentPage: 1, totalPages: 1, totalItems: 2, itemsPerPage: 10 } };
    }
    return api.get('/users', { params });
  },

  getUserById: async (id) => {
    if (useMockApi) {
      await delay(400);
      const user = mockUsers.find(u => u.id === id);
      return user ? { success: true, data: user } : Promise.reject({ status: 404, message: 'User not found' });
    }
    return api.get(`/users/${id}`);
  },

  createUser: async (userData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...userData, id: `usr_${Date.now()}` } };
    }
    return api.post('/users', userData);
  },

  updateUser: async (id, userData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...userData, id } };
    }
    return api.put(`/users/${id}`, userData);
  },

  deleteUser: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true };
    }
    return api.delete(`/users/${id}`);
  }
};
