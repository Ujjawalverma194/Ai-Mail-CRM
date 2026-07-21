const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockOptimizationService = {
  getCampaigns: async () => {
    await delay(300);
    return [
      { id: 'c1', name: 'Q3 Enterprise Lead Nurture', audience: 'Tech Directors', status: 'Draft', scheduledDate: null, score: 72 },
      { id: 'c2', name: 'Black Friday VIP Promo', audience: 'VIP Customers', status: 'Draft', scheduledDate: null, score: 65 },
      { id: 'c3', name: 'Inactive User Reactivation', audience: 'Churn Risk (90d)', status: 'Scheduled', scheduledDate: '2026-08-01', score: 88 },
      { id: 'c4', name: 'Product Update: AI Copilot', audience: 'All Active Users', status: 'Draft', scheduledDate: null, score: 45 },
    ];
  },

  analyzeCampaign: async (campaignId) => {
    await delay(800);

    // Provide different mock data based on score to make it look dynamic
    let baseScore = 65;
    if (campaignId === 'c3') baseScore = 88;
    if (campaignId === 'c1') baseScore = 72;
    if (campaignId === 'c4') baseScore = 45;

    return {
      overallScore: baseScore,
      health: baseScore > 80 ? 'Excellent' : baseScore > 60 ? 'Needs Work' : 'Critical',
      completion: Math.min(100, baseScore + 15),
      
      kpis: {
        openRate: (baseScore * 0.35).toFixed(1),
        ctr: (baseScore * 0.08).toFixed(1),
        conversion: (baseScore * 0.03).toFixed(1),
        bounceRisk: baseScore > 75 ? 'Low' : 'High',
        spamRisk: baseScore < 50 ? 'High' : 'Low'
      },

      breakdown: [
        { category: 'Subject Line', score: Math.min(100, baseScore + 10), target: 90, recommendation: 'Increase urgency words', status: baseScore + 10 >= 90 ? 'Optimized' : 'Needs Work' },
        { category: 'Email Body', score: baseScore, target: 85, recommendation: 'Shorten paragraphs for readability', status: baseScore >= 85 ? 'Optimized' : 'Needs Work' },
        { category: 'CTA Effectiveness', score: Math.min(100, baseScore - 5), target: 95, recommendation: 'Make button contrast higher', status: baseScore - 5 >= 95 ? 'Optimized' : 'Needs Work' },
        { category: 'Personalization', score: Math.min(100, baseScore - 15), target: 80, recommendation: 'Add Company Name fallback', status: baseScore - 15 >= 80 ? 'Optimized' : 'Needs Work' }
      ],

      charts: {
        radar: [
          { subject: 'Subject', A: Math.min(100, baseScore + 10), fullMark: 100 },
          { subject: 'Readability', A: baseScore, fullMark: 100 },
          { subject: 'CTA', A: Math.min(100, baseScore - 5), fullMark: 100 },
          { subject: 'Deliverability', A: baseScore + 5, fullMark: 100 },
          { subject: 'Targeting', A: baseScore - 10, fullMark: 100 }
        ],
        funnel: [
          { name: 'Sent', value: 10000, fill: '#3b82f6' },
          { name: 'Opened', value: Math.floor(10000 * (baseScore * 0.35 / 100)), fill: '#10b981' },
          { name: 'Clicked', value: Math.floor(10000 * (baseScore * 0.08 / 100)), fill: '#f59e0b' },
          { name: 'Converted', value: Math.floor(10000 * (baseScore * 0.03 / 100)), fill: '#8b5cf6' }
        ]
      },

      recommendations: [
        { priority: 'High', impact: '+15% Opens', text: 'Improve subject line urgency by adding time-sensitive words.', action: 'OPTIMIZE_SUBJECT' },
        { priority: 'Medium', impact: '+8% CTR', text: 'Reduce promotional wording in the first paragraph to bypass aggressive spam filters.', action: 'REWRITE_BODY' },
        { priority: 'High', impact: '-5% Bounces', text: 'Your audience contains 15% inactive users. Recommend pruning before send.', action: 'OPTIMIZE_AUDIENCE' }
      ],

      summary: {
        strengths: 'Good sender reputation and well-structured HTML.',
        weaknesses: 'Subject line is too generic; lacks deep personalization.',
        priorityFix: 'Rewrite subject line for urgency.',
        launchRecommendation: baseScore > 80 ? 'Ready to Launch' : 'Optimize Before Launch'
      },
      
      history: {
        previousScore: Math.max(0, baseScore - 12),
        delta: '+12'
      }
    };
  },

  applyAIAction: async (action, currentAnalysis) => {
    await delay(1200);
    // Simulate an improved score and updated metrics
    const newScore = Math.min(95, currentAnalysis.overallScore + 15);
    
    return {
      ...currentAnalysis,
      overallScore: newScore,
      health: newScore > 80 ? 'Excellent' : 'Needs Work',
      completion: Math.min(100, newScore + 5),
      kpis: {
        openRate: (newScore * 0.35).toFixed(1),
        ctr: (newScore * 0.08).toFixed(1),
        conversion: (newScore * 0.03).toFixed(1),
        bounceRisk: 'Low',
        spamRisk: 'Low'
      },
      breakdown: currentAnalysis.breakdown.map(b => ({
        ...b,
        score: Math.min(100, b.score + 20),
        status: b.score + 20 >= b.target ? 'Optimized' : 'Needs Work'
      })),
      charts: {
        ...currentAnalysis.charts,
        radar: currentAnalysis.charts.radar.map(r => ({ ...r, A: Math.min(100, r.A + 15) }))
      },
      recommendations: currentAnalysis.recommendations.filter(r => r.action !== action), // Remove applied recommendation
      summary: {
        ...currentAnalysis.summary,
        launchRecommendation: newScore > 80 ? 'Ready to Launch' : 'Optimize Before Launch'
      },
      history: {
        previousScore: currentAnalysis.overallScore,
        delta: `+${newScore - currentAnalysis.overallScore}`
      }
    };
  }
};
