const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockExecutiveService = {
  getWorkspaceData: async () => {
    await delay(700);
    return {
      isEnabled: true, // Used for toggling empty state
      kpis: {
        revenueForecast: '$4.2M',
        pipelineValue: '$12.5M',
        campaignRoi: '345%',
        predictedOpenRate: '38%',
        predictedCtr: '4.2%',
        deliverabilityHealth: '99%',
        infrastructureHealth: '98%',
        complianceScore: '96/100',
        brandTrust: '94/100',
        leadQuality: 'High',
        executiveHealthScore: '92',
      },
      crossModuleSignals: [
        { module: 'Campaign Builder', status: 'Active', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Enterprise Copilot', status: 'Healthy', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Lead Scoring', status: 'Healthy', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Segmentation', status: 'Active', trend: 'flat', contribution: 'Medium', risk: 'Low' },
        { module: 'Spam Analyzer', status: 'Active', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Inbox Predictor', status: 'Healthy', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Warm-up Monitor', status: 'Active', trend: 'flat', contribution: 'Medium', risk: 'Low' },
        { module: 'Bounce Analysis', status: 'Warning', trend: 'down', contribution: 'Low', risk: 'Medium' },
        { module: 'SMTP Monitor', status: 'Healthy', trend: 'flat', contribution: 'High', risk: 'Low' },
        { module: 'Compliance', status: 'Healthy', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Email Validation', status: 'Healthy', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Reputation Shield', status: 'Healthy', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Personalization', status: 'Active', trend: 'up', contribution: 'Medium', risk: 'Low' },
        { module: 'Campaign Optimization', status: 'Active', trend: 'up', contribution: 'High', risk: 'Low' },
        { module: 'Subject Optimizer', status: 'Healthy', trend: 'up', contribution: 'Medium', risk: 'Low' },
        { module: 'Email Writer', status: 'Active', trend: 'flat', contribution: 'Medium', risk: 'Low' },
        { module: 'Auto Reply', status: 'Healthy', trend: 'flat', contribution: 'Medium', risk: 'Low' }
      ],
      scorecard: {
        revenue: { score: 94, status: 'Excellent' },
        growth: { score: 88, status: 'Good' },
        marketing: { score: 92, status: 'Excellent' },
        sales: { score: 85, status: 'Good' },
        infrastructure: { score: 98, status: 'Excellent' },
        compliance: { score: 96, status: 'Excellent' },
        deliverability: { score: 99, status: 'Excellent' },
        brand: { score: 94, status: 'Excellent' },
        customerQuality: { score: 89, status: 'Good' },
      },
      revenueTrend: [
        { name: 'Jan', forecast: 300, actual: 310 },
        { name: 'Feb', forecast: 350, actual: 360 },
        { name: 'Mar', forecast: 400, actual: 380 },
        { name: 'Apr', forecast: 450, actual: 470 },
        { name: 'May', forecast: 500, actual: 520 },
        { name: 'Jun', forecast: 550, actual: null }, // Future prediction
        { name: 'Jul', forecast: 620, actual: null },
      ],
      roiWaterfall: [
        { name: 'Q1 Spend', value: -120 },
        { name: 'Leads Gen', value: 250 },
        { name: 'Conversions', value: 400 },
        { name: 'Upsells', value: 150 },
        { name: 'Net ROI', value: 680, isTotal: true },
      ],
      regionalPerformance: [
        { region: 'North America', revenue: 2.1, growth: '+15%' },
        { region: 'Europe', revenue: 1.4, growth: '+8%' },
        { region: 'Asia-Pacific', revenue: 0.8, growth: '+22%' },
        { region: 'South America', revenue: 0.3, growth: '+5%' },
      ],
      timelineEvents: [
        { id: 1, title: 'Quarter Started', date: 'Jan 1', status: 'completed' },
        { id: 2, title: 'Campaigns Executed', date: 'Feb 15', status: 'completed' },
        { id: 3, title: 'Lead Growth Spiked', date: 'Mar 10', status: 'completed' },
        { id: 4, title: 'Infrastructure Optimized', date: 'Apr 05', status: 'completed' },
        { id: 5, title: 'Reputation Improved', date: 'May 01', status: 'completed' },
        { id: 6, title: 'Business Growth Target', date: 'Jun 30', status: 'pending' }
      ]
    };
  },

  getCopilotData: async () => {
    await delay(400);
    return {
      overallHealth: 'Excellent',
      predictedRevenue: '$4.2M',
      confidence: '95%',
      boardReadiness: 'High',
      executiveSummary: 'The AI Platform is operating at peak efficiency. Deliverability and infrastructure are pristine. The projected $4.2M revenue forecast is highly likely (95% confidence). The only minor risk is a slight bounce rate increase in legacy campaigns.',
      strategicRisks: [
        { category: 'Audience Quality', description: 'Legacy list decay causing minor bounce alerts.' },
        { category: 'Market Saturation', description: 'High frequency in NA region may fatigue segment.' }
      ],
      recommendations: [
        {
          id: 'rec_1',
          priority: 'High',
          title: 'Increase Campaign Investment',
          description: 'ROI on AI-optimized campaigns is outperforming baseline by 345%. Double down on current successful segments.',
          impact: '+$500k Pipeline'
        },
        {
          id: 'rec_2',
          priority: 'Medium',
          title: 'Expand High Performing Segments',
          description: 'Asia-Pacific is showing 22% growth. Allocate more budget to targeted APAC campaigns.',
          impact: '+12% Lead Volume'
        },
        {
          id: 'rec_3',
          priority: 'Low',
          title: 'Clean Legacy Audience',
          description: 'Run Email Validation across lists older than 6 months to eliminate bounce warnings.',
          impact: '+1% Deliverability'
        }
      ]
    };
  },

  generateBoardReport: async () => {
    await delay(1200);
    return { success: true };
  }
};
