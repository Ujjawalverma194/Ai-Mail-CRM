import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const automationApi = {
  getAutomations: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(600);
      return { success: true, data: [], meta: { currentPage: 1, totalPages: 1, totalItems: 0, itemsPerPage: 10 } };
    }
    return api.get('/automations', { params });
  },

  getAutomationById: async (id) => {
    if (useMockApi) {
      await delay(400);
      return { success: true, data: { id, name: 'Welcome Flow', status: 'ACTIVE' } };
    }
    return api.get(`/automations/${id}`);
  },

  createAutomation: async (data) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...data, id: `auto_${Date.now()}` } };
    }
    return api.post('/automations', data);
  },

  updateAutomation: async (id, data) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...data, id } };
    }
    return api.put(`/automations/${id}`, data);
  },

  deleteAutomation: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true };
    }
    return api.delete(`/automations/${id}`);
  }
};
