import { templatesApi } from '../../../services/api/templatesApi';

const mapTemplate = (row) => ({
  id: row?.id,
  name: row?.name || 'Untitled Template',
  category: Array.isArray(row?.tags) && row.tags.length > 0 ? row.tags[0] : 'Newsletter',
  subject: row?.subject || '',
  previewText: row?.previewText || '',
  body: row?.body || '',
  createdAt: row?.createdAt || new Date().toISOString(),
  updatedAt: row?.updatedAt || new Date().toISOString(),
  isFavorite: Boolean(row?.isFavorite),
  usageCount: Number(row?.usageCount || 0),
});

const toPayload = (template) => ({
  name: template?.name,
  subject: template?.subject || '',
  body: template?.body || '',
  tags: template?.category ? [template.category] : [],
});

export const templateService = {
  getTemplates: async ({ category = 'All', search = '', sortBy = 'newest' } = {}) => {
    const res = await templatesApi.getTemplates({ page: 1, limit: 100 });
    let data = (res?.data || []).map(mapTemplate);

    if (category !== 'All') {
      data = data.filter((t) => t.category === category);
    }

    if (search) {
      const q = search.toLowerCase();
      data = data.filter((t) => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }

    data.sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'most_used') return b.usageCount - a.usageCount;
      if (sortBy === 'recently_updated') return new Date(b.updatedAt) - new Date(a.updatedAt);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return { data, total: data.length };
  },

  getTemplateById: async (id) => {
    const res = await templatesApi.getTemplateById(id);
    return mapTemplate(res?.data);
  },

  createTemplate: async (template) => {
    const res = await templatesApi.createTemplate(toPayload(template));
    return mapTemplate(res?.data);
  },

  updateTemplate: async (id, template) => {
    const res = await templatesApi.updateTemplate(id, toPayload(template));
    return mapTemplate(res?.data);
  },

  duplicateTemplate: async (id) => {
    const original = await templateService.getTemplateById(id);
    const res = await templatesApi.createTemplate({
      name: original.name + ' (Copy)',
      subject: original.subject,
      body: original.body,
      tags: original.category ? [original.category] : [],
    });
    return mapTemplate(res?.data);
  },

  toggleFavorite: async () => {
    return true;
  },

  deleteTemplate: async (id) => {
    await templatesApi.deleteTemplate(id);
    return true;
  },
};
