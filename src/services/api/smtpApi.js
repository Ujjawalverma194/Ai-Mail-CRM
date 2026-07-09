import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const smtpApi = {
  getProviders: async () => {
    if (useMockApi) {
      await delay(600);
      return { success: true, data: [] };
    }
    return api.get('/smtp/providers');
  },

  createProvider: async (data) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...data, id: `smtp_${Date.now()}` } };
    }
    return api.post('/smtp/providers', data);
  },

  updateProvider: async (id, data) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...data, id } };
    }
    return api.put(`/smtp/providers/${id}`, data);
  },

  deleteProvider: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true };
    }
    return api.delete(`/smtp/providers/${id}`);
  },

  testConnection: async (id) => {
    if (useMockApi) {
      await delay(1000);
      return { success: true, message: 'Connection successful' };
    }
    return api.post(`/smtp/providers/${id}/test`);
  }
};
