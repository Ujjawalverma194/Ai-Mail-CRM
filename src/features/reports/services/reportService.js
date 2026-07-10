import { reportsApi } from '../../../services/api/reportsApi';
import { generatePreviewData } from '../data/mockReports';

const mapTypeToCategory = (type) => {
  const t = String(type || '').toUpperCase();
  if (t === 'CAMPAIGN') return 'Campaign Performance';
  if (t === 'AUDIENCE') return 'Audience Growth';
  if (t === 'DELIVERABILITY') return 'Deliverability';
  if (t === 'AUTOMATION') return 'Automation Performance';
  if (t === 'REVENUE') return 'Revenue & ROI';
  return 'Campaign Performance';
};

const mapReport = (row) => ({
  id: row?.id,
  name: row?.name || 'Untitled Report',
  category: mapTypeToCategory(row?.type),
  author: row?.author || 'System',
  createdAt: row?.createdAt || new Date().toISOString(),
  isFavorite: Boolean(row?.isFavorite),
  isScheduled: Boolean(row?.isScheduled),
  type: row?.type?.toLowerCase?.() || 'bar',
});

export const reportService = {
  getReports: async ({ category = 'All', search = '' } = {}) => {
    const res = await reportsApi.getReports({ page: 1, limit: 100 });
    let data = (res?.data || []).map(mapReport);

    if (category !== 'All') {
      data = data.filter((r) => r.category === category);
    }

    if (search) {
      const q = search.toLowerCase();
      data = data.filter((r) => r.name.toLowerCase().includes(q));
    }

    data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { data, total: data.length };
  },

  getScheduledReports: async () => {
    const res = await reportsApi.getReports({ page: 1, limit: 100 });
    return (res?.data || [])
      .map(mapReport)
      .filter((r) => r.isScheduled)
      .map((r) => ({
        id: r.id,
        reportName: r.name,
        frequency: 'Weekly (Monday, 9:00 AM)',
        recipients: 'team@example.com',
        format: 'PDF',
        status: 'Active',
      }));
  },

  createReport: async (payload) => {
    const res = await reportsApi.generateReport(payload);
    return mapReport(res?.data);
  },

  toggleFavorite: async () => {
    return true;
  },

  deleteReport: async (id) => {
    await reportsApi.deleteReport(id);
    return true;
  },

  getPreviewData: async (type) => {
    return generatePreviewData(type);
  },
};
