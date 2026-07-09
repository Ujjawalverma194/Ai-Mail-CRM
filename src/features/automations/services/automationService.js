import { mockAutomations, mockTemplates } from '../data/mockAutomations';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let automationsData = [...mockAutomations];

export const automationService = {
  getAutomations: async ({ search = '', status = 'All' }) => {
    await delay(600);

    let filtered = [...automationsData];

    if (status !== 'All') {
      filtered = filtered.filter(a => a.status === status);
    }

    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(a => a.name.toLowerCase().includes(s) || a.trigger.toLowerCase().includes(s));
    }

    filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    return { data: filtered, total: filtered.length };
  },

  getTemplates: async () => {
    await delay(400);
    return mockTemplates;
  },

  getAutomationById: async (id) => {
    await delay(500);
    const wf = automationsData.find(a => a.id === id);
    if (!wf) throw new Error('Automation not found');
    return wf;
  },

  toggleStatus: async (id) => {
    await delay(400);
    automationsData = automationsData.map(a => {
      if (a.id === id) {
        return { ...a, status: a.status === 'Active' ? 'Paused' : 'Active' };
      }
      return a;
    });
    return automationsData.find(a => a.id === id);
  },

  deleteAutomation: async (id) => {
    await delay(600);
    automationsData = automationsData.filter(a => a.id !== id);
    return true;
  }
};
