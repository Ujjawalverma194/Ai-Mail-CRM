import { api } from '../../../services/api/apiClient';

const mapStatusToUi = (status) => {
  const normalized = String(status || '').toUpperCase();
  if (normalized === 'DRAFT') return 'Draft';
  if (normalized === 'SCHEDULED') return 'Scheduled';
  if (normalized === 'SENDING') return 'Running';
  if (normalized === 'SENT') return 'Completed';
  if (normalized === 'PARTIAL') return 'Running';
  if (normalized === 'PAUSED') return 'Paused';
  if (normalized === 'ARCHIVED') return 'Archived';
  return status || 'Draft';
};

const mapStatusToApi = (status) => {
  const normalized = String(status || '').toUpperCase();
  if (normalized === 'DRAFT') return 'DRAFT';
  if (normalized === 'SCHEDULED') return 'SCHEDULED';
  if (normalized === 'RUNNING') return 'SENDING';
  if (normalized === 'COMPLETED') return 'SENT';
  if (normalized === 'PAUSED') return 'PAUSED';
  if (normalized === 'ARCHIVED') return 'ARCHIVED';
  return 'DRAFT';
};

const mapCampaign = (row) => {
  const sent = Number(row?.sentCount || 0);
  const opens = Number(row?.openCount || 0);
  const clicks = Number(row?.clickCount || 0);

  const openRate = sent > 0 ? Math.round((opens / sent) * 1000) / 10 : 0;
  const clickRate = sent > 0 ? Math.round((clicks / sent) * 1000) / 10 : 0;

  return {
    id: row?.id,
    name: row?.name || 'Untitled Campaign',
    subject: row?.subject || '',
    status: mapStatusToUi(row?.status),
    audience: 'All Contacts',
    audienceSize: sent,
    emailsSent: sent,
    openRate,
    clickRate,
    owner: 'Current User',
    createdAt: new Date().toISOString(),
    scheduledDate: null,
  };
};

export const campaignService = {
  getCampaigns: async (params = {}) => {
    const { page = 1, limit = 10, search = '', status = 'All' } = params;

    const res = await api.get('/campaigns', { params: { page, limit } });
    let mapped = (res?.data || []).map(mapCampaign);

    if (status && status !== 'All') {
      mapped = mapped.filter((c) => c.status === status);
    }

    if (search) {
      const q = search.toLowerCase();
      mapped = mapped.filter((c) => c.name.toLowerCase().includes(q));
    }

    return {
      data: mapped,
      meta: {
        total: res?.meta?.totalItems ?? mapped.length,
        page: res?.meta?.currentPage ?? page,
        limit: res?.meta?.itemsPerPage ?? limit,
        totalPages: res?.meta?.totalPages ?? 1,
      },
    };
  },

  getCampaignById: async (id) => {
    const res = await api.get('/campaigns/' + id);
    return mapCampaign(res?.data);
  },

  createCampaign: async (campaignData) => {
    const payload = {
      name: campaignData.name,
      subject: campaignData.subject || '',
      content: campaignData.content || '<p>Email content</p>',
      status: mapStatusToApi(campaignData.status),
      smtpProviderId: campaignData.smtpProviderId,
    };

    const res = await api.post('/campaigns', payload);
    return mapCampaign(res?.data);
  },

  updateCampaign: async (id, campaignData) => {
    const payload = {
      name: campaignData.name,
      subject: campaignData.subject,
      content: campaignData.content,
      status: mapStatusToApi(campaignData.status),
      smtpProviderId: campaignData.smtpProviderId,
    };

    const res = await api.put('/campaigns/' + id, payload);
    return mapCampaign(res?.data);
  },

  duplicateCampaign: async (id) => {
    const original = await api.get('/campaigns/' + id);
    const row = original?.data || {};

    const copyPayload = {
      name: (row.name || 'Untitled Campaign') + ' (Copy)',
      subject: row.subject || '',
      content: row.content || '',
      status: 'DRAFT',
      smtpProviderId: row.smtpProviderId,
    };

    const res = await api.post('/campaigns', copyPayload);
    return mapCampaign(res?.data);
  },

  deleteCampaign: async (id) => {
    await api.delete('/campaigns/' + id);
    return true;
  },

  bulkAction: async (ids, action) => {
    if (action === 'delete') {
      await Promise.all(ids.map((id) => api.delete('/campaigns/' + id)));
      return true;
    }

    if (action === 'archive') {
      await Promise.all(ids.map((id) => api.put('/campaigns/' + id, { status: 'ARCHIVED' })));
      return true;
    }

    return true;
  },
};
