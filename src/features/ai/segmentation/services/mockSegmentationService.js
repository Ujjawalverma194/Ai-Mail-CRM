const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockSegmentationService = {
  getSegmentsLibrary: async () => {
    await delay(300);
    return {
      saved: [
        { id: 's1', name: 'High Intent Leads', size: 12500 },
        { id: 's2', name: 'Inactive Customers (90d)', size: 4300 },
        { id: 's3', name: 'Enterprise IT Directors', size: 850 }
      ],
      suggested: [
        { id: 'a1', name: 'Churn Risk (Predicted)', description: 'Users showing declining engagement in the last 30 days.' },
        { id: 'a2', name: 'VIP Candidates', description: 'Top 5% purchasers who opened the last 3 campaigns.' }
      ],
      templates: [
        { id: 't1', name: 'Geographic Focus', type: 'Location' },
        { id: 't2', name: 'Behavioral Engagement', type: 'Activity' }
      ]
    };
  },

  analyzeConditions: async (conditions) => {
    await delay(800);
    
    // Simulate analyzing the conditions to return mock audience size and AI metrics
    let baseSize = 50000;
    
    // Deduct size based on number of conditions to simulate narrowing down
    const narrowFactor = Math.pow(0.6, conditions.length);
    const estimatedSize = Math.max(100, Math.floor(baseSize * narrowFactor));
    
    // Calculate mock metrics
    let qualityScore = 85;
    let openRate = 22.5;
    let ctr = 3.2;
    let conversion = 1.1;
    let recommendations = [];
    
    if (conditions.length === 0) {
      qualityScore = 40;
      openRate = 12.0;
      ctr = 1.0;
      recommendations.push({ text: 'This audience is too broad. Add filters to improve engagement.', action: 'ADD_INDUSTRY' });
    } else if (conditions.length > 5) {
      qualityScore = 60;
      recommendations.push({ text: 'Audience might be too narrow. Consider relaxing some conditions.', action: 'REMOVE_LAST' });
    } else {
      openRate += conditions.length * 2.1;
      ctr += conditions.length * 0.8;
      conversion += conditions.length * 0.4;
      
      if (!conditions.some(c => c.field === 'Industry')) {
        recommendations.push({ text: 'Adding an Industry filter typically boosts conversion by 15%.', action: 'ADD_INDUSTRY' });
      }
      if (!conditions.some(c => c.field === 'Engagement')) {
        recommendations.push({ text: 'Consider filtering inactive contacts to protect sender reputation.', action: 'ADD_ENGAGEMENT' });
      }
    }
    
    // Generate mock audience
    const mockAudience = Array(Math.min(10, estimatedSize)).fill(null).map((_, i) => ({
      id: `c${i}`,
      name: ['John Smith', 'Sarah Johnson', 'Rahul Sharma', 'Emily Brown', 'Michael Lee', 'David Clark', 'Anna Davis'][i % 7],
      company: ['Acme Corp', 'Globex', 'Stark Ind.', 'Wayne Ent', 'Umbrella'][i % 5],
      industry: ['Tech', 'Finance', 'Aerospace', 'Security', 'Biotech'][i % 5],
      location: ['New York', 'London', 'Mumbai', 'Gotham', 'Raccoon City'][i % 5],
      score: Math.floor(Math.random() * 40) + 60,
      status: ['Active', 'Active', 'Active', 'Inactive', 'Hot'][i % 5]
    }));

    // Generate mock chart data
    const industryData = [
      { name: 'Tech', value: 45 },
      { name: 'Finance', value: 25 },
      { name: 'Healthcare', value: 15 },
      { name: 'Retail', value: 10 },
      { name: 'Other', value: 5 }
    ];

    const scoreData = [
      { name: '0-20', count: 120 },
      { name: '21-40', count: 450 },
      { name: '41-60', count: 800 },
      { name: '61-80', count: 1200 },
      { name: '81-100', count: 650 }
    ];

    return {
      metrics: {
        qualityScore: Math.min(100, Math.max(0, qualityScore)),
        estimatedSize,
        openRate: openRate.toFixed(1),
        ctr: ctr.toFixed(1),
        conversion: conversion.toFixed(1),
        diversity: 'High',
        riskLevel: conditions.length === 0 ? 'High' : 'Low'
      },
      health: {
        coverage: 92,
        accuracy: 98,
        freshness: 95,
        duplicates: 12,
        invalidEmails: 4
      },
      recommendations,
      audience: mockAudience,
      charts: {
        industry: industryData,
        scores: scoreData
      }
    };
  },

  applyAIAction: async (action, currentConditions) => {
    await delay(1000);
    let newConditions = [...currentConditions];
    
    switch(action) {
      case 'ADD_INDUSTRY':
        newConditions.push({ id: Date.now().toString(), field: 'Industry', operator: 'equals', value: 'Technology', logic: 'AND' });
        break;
      case 'ADD_ENGAGEMENT':
        newConditions.push({ id: Date.now().toString(), field: 'Engagement', operator: 'greater_than', value: '30 days', logic: 'AND' });
        break;
      case 'REMOVE_LAST':
        newConditions.pop();
        break;
      case 'VIP_CUSTOMERS':
        newConditions = [
          { id: '1', field: 'Purchases', operator: 'greater_than', value: '$5,000', logic: 'AND' },
          { id: '2', field: 'Lead Score', operator: 'greater_than', value: '90', logic: 'AND' }
        ];
        break;
      case 'INACTIVE_USERS':
        newConditions = [
          { id: '1', field: 'Last Login', operator: 'older_than', value: '90 days', logic: 'AND' },
          { id: '2', field: 'Email Opens', operator: 'equals', value: '0', logic: 'AND' }
        ];
        break;
      case 'OPTIMIZE':
        // Just tweak the existing conditions to look optimized
        if (newConditions.length > 0) {
          newConditions[0].operator = 'is_exactly';
        }
        break;
      default:
        break;
    }
    return newConditions;
  }
};
