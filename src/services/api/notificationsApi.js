import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const notificationsApi = {
  getNotifications: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(600);
      return { success: true, data: [], meta: { currentPage: 1, totalPages: 1, totalItems: 0, itemsPerPage: 10 } };
    }
    return api.get('/notifications', { params });
  },

  markAsRead: async (id) => {
    if (useMockApi) {
      await delay(300);
      return { success: true };
    }
    return api.patch(`/notifications/${id}/read`);
  },

  markAllAsRead: async () => {
    if (useMockApi) {
      await delay(400);
      return { success: true };
    }
    return api.post('/notifications/mark-all-read');
  }
};
