import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const reportsApi = {
  getReports: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(600);
      return { success: true, data: [], meta: { currentPage: 1, totalPages: 1, totalItems: 0, itemsPerPage: 10 } };
    }
    return api.get('/reports', { params });
  },

  getReportById: async (id) => {
    if (useMockApi) {
      await delay(400);
      return { success: true, data: { id, name: 'Q1 Performance' } };
    }
    return api.get(`/reports/${id}`);
  },

  generateReport: async (config) => {
    if (useMockApi) {
      await delay(1200);
      return { success: true, data: { id: `rep_${Date.now()}`, ...config } };
    }
    return api.post('/reports/generate', config);
  },

  deleteReport: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true };
    }
    return api.delete(`/reports/${id}`);
  }
};
