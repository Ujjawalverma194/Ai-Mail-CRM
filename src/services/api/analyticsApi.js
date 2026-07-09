import { api, useMockApi } from './apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyticsApi = {
  getDashboardKPIs: async () => {
    if (useMockApi) {
      await delay(800);
      return {
        success: true,
        data: {
          totalSubscribers: 12500,
          activeCampaigns: 3,
          avgOpenRate: 24.5,
          avgClickRate: 4.2
        }
      };
    }
    return api.get('/analytics/kpis');
  },

  getCampaignPerformance: async (campaignId) => {
    if (useMockApi) {
      await delay(600);
      return {
        success: true,
        data: {
          sent: 5000,
          delivered: 4950,
          opens: 1200,
          clicks: 300,
          bounces: 50
        }
      };
    }
    return api.get(`/analytics/campaigns/${campaignId}`);
  }
};
