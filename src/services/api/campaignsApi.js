import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockCampaigns = [
  { id: 'camp_1', name: 'Summer Sale', status: 'SENT', sentCount: 1500, openCount: 450, clickCount: 120 },
  { id: 'camp_2', name: 'Welcome Series', status: 'DRAFT', sentCount: 0, openCount: 0, clickCount: 0 }
];

export const campaignsApi = {
  getCampaigns: async (params = { page: 1, limit: 10 }) => {
    if (useMockApi) {
      await delay(600);
      return {
        success: true,
        data: mockCampaigns,
        meta: { currentPage: params.page, totalPages: 1, totalItems: 2, itemsPerPage: params.limit }
      };
    }
    return api.get('/campaigns', { params });
  },

  getCampaignById: async (id) => {
    if (useMockApi) {
      await delay(400);
      const campaign = mockCampaigns.find(c => c.id === id);
      if (!campaign) return Promise.reject({ status: 404, message: 'Campaign not found' });
      return { success: true, data: campaign };
    }
    return api.get(`/campaigns/${id}`);
  },

  createCampaign: async (campaignData) => {
    if (useMockApi) {
      await delay(1000);
      return { success: true, data: { ...campaignData, id: `camp_${Math.random()}` } };
    }
    return api.post('/campaigns', campaignData);
  },

  updateCampaign: async (id, campaignData) => {
    if (useMockApi) {
      await delay(800);
      return { success: true, data: { ...campaignData, id } };
    }
    return api.put(`/campaigns/${id}`, campaignData);
  },

  deleteCampaign: async (id) => {
    if (useMockApi) {
      await delay(500);
      return { success: true, message: 'Campaign deleted successfully' };
    }
    return api.delete(`/campaigns/${id}`);
  },

  sendCampaign: async (id) => {
    if (useMockApi) {
      await delay(1200);
      return { success: true, message: 'Campaign is now sending' };
    }
    return api.post(`/campaigns/${id}/send`);
  }
};
