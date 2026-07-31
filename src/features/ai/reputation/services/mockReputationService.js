const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockReputationService = {
  getWorkspaceData: async () => {
    await delay(700);
    return {
      isEnabled: true, // Flag for empty state toggling
      kpis: {
        overallScore: 92,
        domainReputation: 'Excellent',
        ipReputation: 'Good',
        spamComplaintRate: '0.08%',
        inboxPlacement: '94%',
        authHealth: '100%',
        threatLevel: 'Low',
        brandTrustIndex: 88,
      },
      domains: [
        { id: 1, name: 'acme.com', status: 'Protected', score: 95 },
        { id: 2, name: 'marketing.acme.com', status: 'Protected', score: 92 },
        { id: 3, name: 'support.acme.com', status: 'Warning', score: 78 }
      ],
      incidents: [
        { id: 'INC-402', severity: 'High', domain: 'support.acme.com', detectedBy: 'Spam Analyzer', status: 'Open', recommendedAction: 'Review recent campaign targeting', owner: 'Unassigned', lastUpdated: '10m ago' },
        { id: 'INC-401', severity: 'Medium', domain: 'acme.com', detectedBy: 'Compliance AI', status: 'Mitigated', recommendedAction: 'None', owner: 'Alex M.', lastUpdated: '2h ago' },
        { id: 'INC-400', severity: 'Low', domain: 'marketing.acme.com', detectedBy: 'Inbox Predictor', status: 'Closed', recommendedAction: 'None', owner: 'System', lastUpdated: '1d ago' },
      ],
      trendData: [
        { name: 'Mon', score: 85, complaints: 12 },
        { name: 'Tue', score: 86, complaints: 10 },
        { name: 'Wed', score: 88, complaints: 8 },
        { name: 'Thu', score: 82, complaints: 15 },
        { name: 'Fri', score: 89, complaints: 5 },
        { name: 'Sat', score: 91, complaints: 2 },
        { name: 'Sun', score: 92, complaints: 1 },
      ],
      globalHealth: [
        { region: 'North America', health: 96, complaints: '0.04%', inbox: '97%' },
        { region: 'Europe', health: 91, complaints: '0.07%', inbox: '93%' },
        { region: 'Asia-Pacific', health: 85, complaints: '0.12%', inbox: '88%' },
        { region: 'South America', health: 89, complaints: '0.09%', inbox: '90%' },
      ],
      crossModuleSignals: [
        { module: 'Spam Analyzer', status: 'Healthy', contribution: '+4%', trend: 'up' },
        { module: 'Warm-up Monitor', status: 'Active', contribution: '+2%', trend: 'up' },
        { module: 'Compliance', status: 'Healthy', contribution: '+5%', trend: 'flat' },
        { module: 'SMTP Health', status: 'Warning', contribution: '-1%', trend: 'down' },
        { module: 'Inbox Predictor', status: 'Healthy', contribution: '+3%', trend: 'up' },
      ]
    };
  },

  getCopilotData: async () => {
    await delay(400);
    return {
      overallRisk: 'Low',
      criticalThreats: 1,
      emergingRisks: 2,
      predictedReputation: 95,
      confidence: 94,
      executiveSummary: 'Brand reputation is highly stable. Inbox placement in North America is driving the overall score. Address the SMTP warning on support.acme.com to prevent potential deliverability drops.',
      recommendations: [
        {
          id: 'rec_1',
          priority: 'High',
          title: 'Investigate Complaints',
          description: 'Spike in spam complaints detected on support.acme.com for yesterday\'s ticket updates.',
          impact: '+3% Domain Rep'
        },
        {
          id: 'rec_2',
          priority: 'Medium',
          title: 'Optimize Authentication',
          description: 'DMARC policy on support.acme.com is set to p=none. Consider moving to p=quarantine.',
          impact: '+5% Security Score'
        },
        {
          id: 'rec_3',
          priority: 'Low',
          title: 'Clean Audience',
          description: 'Asia-Pacific segment has a high hard bounce rate. Run email validation.',
          impact: '+1% Inbox Placement'
        }
      ]
    };
  },

  applyRecommendation: async (id) => {
    await delay(800);
    return { success: true };
  }
};
