import { automationApi } from '../../../services/api/automationApi';
import { mockTemplates } from '../data/mockAutomations';

const mapStatusToUi = (status) => {
  const normalized = String(status || '').toUpperCase();
  if (normalized === 'ACTIVE') return 'Active';
  if (normalized === 'PAUSED') return 'Paused';
  return 'Draft';
};

const mapStatusToApi = (status) => {
  const normalized = String(status || '').toUpperCase();
  if (normalized === 'ACTIVE') return 'ACTIVE';
  if (normalized === 'PAUSED') return 'PAUSED';
  return 'DRAFT';
};

const mapAutomation = (row) => ({
  id: row?.id,
  name: row?.name || 'Untitled Automation',
  status: mapStatusToUi(row?.status),
  trigger: row?.triggerType || 'Manual',
  enrolledContacts: Number(row?.config?.enrolledContacts || 0),
  totalRuns: Number(row?.config?.totalRuns || 0),
  updatedAt: row?.updatedAt || new Date().toISOString(),
  createdAt: row?.createdAt || new Date().toISOString(),
  config: row?.config || {},
});

export const automationService = {
  getAutomations: async ({ search = '', status = 'All' } = {}) => {
    const res = await automationApi.getAutomations({ page: 1, limit: 100 });
    let data = (res?.data || []).map(mapAutomation);

    if (status !== 'All') {
      data = data.filter((a) => a.status === status);
    }

    if (search) {
      const q = search.toLowerCase();
      data = data.filter((a) => a.name.toLowerCase().includes(q) || a.trigger.toLowerCase().includes(q));
    }

    data.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    return { data, total: data.length };
  },

  getTemplates: async () => {
    return mockTemplates;
  },

  getAutomationById: async (id) => {
    const res = await automationApi.getAutomationById(id);
    return mapAutomation(res?.data);
  },

  createAutomation: async (payload) => {
    const res = await automationApi.createAutomation({
      name: payload?.name,
      status: mapStatusToApi(payload?.status),
      triggerType: payload?.triggerType || 'MANUAL',
      config: payload?.config || {},
    });
    return mapAutomation(res?.data);
  },

  updateAutomation: async (id, payload) => {
    const res = await automationApi.updateAutomation(id, {
      name: payload?.name,
      status: mapStatusToApi(payload?.status),
      triggerType: payload?.triggerType,
      config: payload?.config,
    });
    return mapAutomation(res?.data);
  },

  toggleStatus: async (id) => {
    const current = await automationService.getAutomationById(id);
    const nextStatus = current.status === 'Active' ? 'PAUSED' : 'ACTIVE';
    const res = await automationApi.updateAutomation(id, { status: nextStatus });
    return mapAutomation(res?.data);
  },

  deleteAutomation: async (id) => {
    await automationApi.deleteAutomation(id);
    return true;
  },
};
