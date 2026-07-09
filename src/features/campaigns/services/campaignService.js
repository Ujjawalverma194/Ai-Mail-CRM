import { mockCampaigns } from '../data/mockCampaigns';

// In-memory store for the session
let campaignsStore = [...mockCampaigns];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const campaignService = {
  getCampaigns: async (params = {}) => {
    await delay(600); // Simulate network

    const { page = 1, limit = 10, search = '', status = 'All' } = params;

    let filtered = [...campaignsStore];

    // Status filter
    if (status && status !== 'All') {
      filtered = filtered.filter(c => c.status === status);
    }

    // Search filter
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(c => c.name.toLowerCase().includes(q));
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedItems = filtered.slice(offset, offset + limit);

    return {
      data: paginatedItems,
      meta: { total, page, limit, totalPages }
    };
  },

  getCampaignById: async (id) => {
    await delay(400);
    const campaign = campaignsStore.find(c => c.id === id);
    if (!campaign) throw new Error('Campaign not found');
    return campaign;
  },

  createCampaign: async (campaignData) => {
    await delay(800);
    const newCampaign = {
      ...campaignData,
      id: "CAMP-" + Math.floor(Math.random() * 10000).toString().padStart(4, '0'),
      emailsSent: 0,
      openRate: 0,
      clickRate: 0,
      createdAt: new Date().toISOString(),
      owner: "Current User"
    };
    campaignsStore.unshift(newCampaign);
    return newCampaign;
  },

  updateCampaign: async (id, campaignData) => {
    await delay(600);
    const index = campaignsStore.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Campaign not found');
    
    campaignsStore[index] = { ...campaignsStore[index], ...campaignData };
    return campaignsStore[index];
  },

  duplicateCampaign: async (id) => {
    await delay(800);
    const original = campaignsStore.find(c => c.id === id);
    if (!original) throw new Error('Campaign not found');

    const duplicate = {
      ...original,
      id: "CAMP-" + Math.floor(Math.random() * 10000).toString().padStart(4, '0'),
      name: original.name + " (Copy)",
      status: "Draft",
      emailsSent: 0,
      openRate: 0,
      clickRate: 0,
      createdAt: new Date().toISOString(),
      scheduledDate: null
    };
    campaignsStore.unshift(duplicate);
    return duplicate;
  },

  deleteCampaign: async (id) => {
    await delay(600);
    campaignsStore = campaignsStore.filter(c => c.id !== id);
    return true;
  },

  bulkAction: async (ids, action) => {
    await delay(1000);
    if (action === 'delete') {
      campaignsStore = campaignsStore.filter(c => !ids.includes(c.id));
    } else if (action === 'archive') {
      campaignsStore = campaignsStore.map(c => 
        ids.includes(c.id) ? { ...c, status: 'Archived' } : c
      );
    }
    return true;
  }
};
