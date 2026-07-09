import { mockReports, mockScheduledReports, generatePreviewData } from '../data/mockReports';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let reportsData = [...mockReports];
let scheduledData = [...mockScheduledReports];

export const reportService = {
  getReports: async ({ category = 'All', search = '' }) => {
    await delay(500);

    let filtered = [...reportsData];

    if (category !== 'All') {
      filtered = filtered.filter(r => r.category === category);
    }

    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(r => r.name.toLowerCase().includes(s));
    }

    // Sort by latest
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return { data: filtered, total: filtered.length };
  },

  getScheduledReports: async () => {
    await delay(400);
    return scheduledData;
  },

  toggleFavorite: async (id) => {
    await delay(300);
    reportsData = reportsData.map(r => 
      r.id === id ? { ...r, isFavorite: !r.isFavorite } : r
    );
    return reportsData.find(r => r.id === id);
  },

  deleteReport: async (id) => {
    await delay(500);
    reportsData = reportsData.filter(r => r.id !== id);
    return true;
  },

  getPreviewData: async (type) => {
    await delay(800); // simulate query building
    return generatePreviewData(type);
  }
};
