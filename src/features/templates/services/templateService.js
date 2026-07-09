import { mockTemplates } from '../data/mockTemplates';

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let templatesData = [...mockTemplates];

export const templateService = {
  getTemplates: async ({ category = 'All', search = '', sortBy = 'newest' }) => {
    await delay(600); // Simulate network

    let filtered = [...templatesData];

    if (category !== 'All') {
      filtered = filtered.filter(t => t.category === category);
    }

    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(t => 
        t.name.toLowerCase().includes(s) || 
        t.category.toLowerCase().includes(s)
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt);
        case 'most_used': return b.usageCount - a.usageCount;
        case 'recently_updated': return new Date(b.updatedAt) - new Date(a.updatedAt);
        default: return 0;
      }
    });

    return {
      data: filtered,
      total: filtered.length
    };
  },

  getTemplateById: async (id) => {
    await delay(400);
    const template = templatesData.find(t => t.id === id);
    if (!template) throw new Error('Template not found');
    return template;
  },

  duplicateTemplate: async (id) => {
    await delay(500);
    const template = templatesData.find(t => t.id === id);
    if (!template) throw new Error('Template not found');
    
    const newTemplate = {
      ...template,
      id: "tpl-" + Date.now(),
      name: template.name + " (Copy)",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      usageCount: 0,
      isFavorite: false
    };
    
    templatesData = [newTemplate, ...templatesData];
    return newTemplate;
  },

  toggleFavorite: async (id) => {
    await delay(300);
    templatesData = templatesData.map(t => 
      t.id === id ? { ...t, isFavorite: !t.isFavorite } : t
    );
    return templatesData.find(t => t.id === id);
  },

  deleteTemplate: async (id) => {
    await delay(500);
    templatesData = templatesData.filter(t => t.id !== id);
    return true;
  }
};
