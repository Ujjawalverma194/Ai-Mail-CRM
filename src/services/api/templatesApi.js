import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockTemplates = [
  { id: 'tpl_1', name: 'Welcome Email', tags: ['onboarding'] },
  { id: 'tpl_2', name: 'Monthly Newsletter', tags: ['newsletter'] }
];

export const templatesApi = {
  getTemplates: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(500);
      return { success: true, data: mockTemplates, meta: { currentPage: 1, totalPages: 1, totalItems: 2, itemsPerPage: 10 } };
    }
    return api.get('/templates', { params });
  },

  getTemplateById: async (id) => {
    if (useMockApi) {
      await delay(400);
      const template = mockTemplates.find(t => t.id === id);
      return template ? { success: true, data: template } : Promise.reject({ status: 404, message: 'Template not found' });
    }
    return api.get(`/templates/${id}`);
  },

  createTemplate: async (templateData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...templateData, id: `tpl_${Date.now()}` } };
    }
    return api.post('/templates', templateData);
  },

  updateTemplate: async (id, templateData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...templateData, id } };
    }
    return api.put(`/templates/${id}`, templateData);
  },

  deleteTemplate: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true };
    }
    return api.delete(`/templates/${id}`);
  }
};
