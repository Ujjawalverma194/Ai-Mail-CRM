import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Data
const mockContacts = [
  { id: 'c_1', email: 'alice@example.com', firstName: 'Alice', status: 'SUBSCRIBED', tags: ['vip'] },
  { id: 'c_2', email: 'bob@example.com', firstName: 'Bob', status: 'UNSUBSCRIBED', tags: [] }
];

export const contactsApi = {
  getContacts: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(600);
      return {
        success: true,
        data: mockContacts,
        meta: { currentPage: params.page, totalPages: 1, totalItems: 2, itemsPerPage: params.limit }
      };
    }
    return api.get('/contacts', { params });
  },

  getContactById: async (id) => {
    if (useMockApi) {
      await delay(400);
      const contact = mockContacts.find(c => c.id === id);
      if (!contact) return Promise.reject({ status: 404, message: 'Contact not found' });
      return { success: true, data: contact };
    }
    return api.get(`/contacts/${id}`);
  },

  createContact: async (contactData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...contactData, id: `c_${Math.random()}` } };
    }
    return api.post('/contacts', contactData);
  },

  updateContact: async (id, contactData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...contactData, id } };
    }
    return api.put(`/contacts/${id}`, contactData);
  },

  deleteContact: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true, message: 'Contact deleted successfully' };
    }
    return api.delete(`/contacts/${id}`);
  }
};
