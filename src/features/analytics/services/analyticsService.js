import { generateTrendData, DEVICE_DATA, COUNTRY_DATA, TOP_CAMPAIGNS, KPI_SUMMARY, AI_INSIGHTS } from '../data/mockAnalytics';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyticsService = {
  getDashboardData: async (dateRange = '30d') => {
    await delay(800); // Simulate heavy analytics query

    // In a real app, dateRange would alter the data. We'll just generate fresh data.
    const trendData = generateTrendData();

    return {
      trendData,
      deviceData: DEVICE_DATA,
      countryData: COUNTRY_DATA,
      topCampaigns: TOP_CAMPAIGNS,
      kpiSummary: KPI_SUMMARY,
      insights: AI_INSIGHTS
    };
  }
};
