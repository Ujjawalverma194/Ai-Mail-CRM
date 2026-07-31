const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockWarmupService = {
  getMailboxes: async () => {
    await delay(300);
    return [
      { id: 'm1', email: 'sales@globex.com', domain: 'globex.com', status: 'Warming', health: 92, activeSince: '4 weeks', provider: 'Google' },
      { id: 'm2', email: 'hello@globex.com', domain: 'globex.com', status: 'Fully Warm', health: 98, activeSince: '6 months', provider: 'Google' },
      { id: 'm3', email: 'support@stark.io', domain: 'stark.io', status: 'Paused', health: 45, activeSince: '1 week', provider: 'Microsoft' },
      { id: 'm4', email: 'marketing@acme.co', domain: 'acme.co', status: 'Initial', health: 70, activeSince: '3 days', provider: 'Google' },
    ];
  },

  getMailboxDetails: async (mailboxId) => {
    await delay(600);

    let baseHealth = 92;
    let stage = 3; // 0=Connected, 1=Auth, 2=Initial, 3=Reputation, 4=Steady, 5=Warm
    
    if (mailboxId === 'm2') { baseHealth = 98; stage = 5; }
    if (mailboxId === 'm3') { baseHealth = 45; stage = 2; }
    if (mailboxId === 'm4') { baseHealth = 70; stage = 1; }

    return {
      overview: {
        healthScore: baseHealth,
        riskLevel: baseHealth > 85 ? 'Low Risk' : (baseHealth > 60 ? 'Moderate Risk' : 'High Risk'),
        warmupStage: stage,
        dailyLimit: baseHealth > 85 ? 150 : (baseHealth > 60 ? 50 : 15),
        currentVolume: baseHealth > 85 ? 142 : (baseHealth > 60 ? 45 : 10),
        inboxRate: (baseHealth * 0.95).toFixed(1),
        spamRate: (100 - baseHealth * 0.95).toFixed(1),
        replyRate: (baseHealth * 0.3).toFixed(1),
      },

      diagnostics: {
        spf: { status: 'Pass', text: 'Valid record found' },
        dkim: { status: baseHealth > 50 ? 'Pass' : 'Fail', text: baseHealth > 50 ? 'Signature valid' : 'Missing selector' },
        dmarc: { status: baseHealth > 80 ? 'Pass' : 'Warning', text: baseHealth > 80 ? 'Policy p=reject' : 'Policy p=none (Vulnerable)' },
        blacklist: { status: baseHealth > 60 ? 'Clear' : 'Listed', text: baseHealth > 60 ? 'Not listed on any major blacklists' : 'Listed on Spamhaus' },
      },

      providers: [
        { name: 'Google Workspace', inbox: Math.min(100, baseHealth + 2), spam: Math.max(0, 98 - baseHealth), status: baseHealth > 75 ? 'Excellent' : 'Warning' },
        { name: 'Microsoft Outlook', inbox: Math.min(100, baseHealth - 5), spam: Math.max(0, 105 - baseHealth), status: baseHealth > 80 ? 'Good' : 'Warning' },
        { name: 'Yahoo', inbox: Math.min(100, baseHealth + 5), spam: Math.max(0, 95 - baseHealth), status: 'Excellent' },
        { name: 'Apple Mail', inbox: Math.min(100, baseHealth), spam: Math.max(0, 100 - baseHealth), status: 'Good' },
      ],

      charts: {
        trend: [
          { day: 'Day 1', inbox: 40, spam: 60 },
          { day: 'Day 5', inbox: 55, spam: 45 },
          { day: 'Day 10', inbox: 70, spam: 30 },
          { day: 'Day 15', inbox: 85, spam: 15 },
          { day: 'Day 20', inbox: Math.min(100, baseHealth), spam: Math.max(0, 100 - baseHealth) },
        ],
        volume: [
          { day: 'Day 1', sent: 5 },
          { day: 'Day 5', sent: 20 },
          { day: 'Day 10', sent: 45 },
          { day: 'Day 15', sent: 80 },
          { day: 'Day 20', sent: baseHealth > 80 ? 140 : 50 },
        ]
      },

      recommendations: baseHealth > 85 ? [
        { text: 'Mailbox is performing optimally. Maintain current sending volume of 150/day.', action: null, priority: 'Low' }
      ] : baseHealth > 60 ? [
        { text: 'DMARC policy is currently set to p=none. Recommend upgrading to p=quarantine for better protection.', action: 'OPTIMIZE_AUTH', priority: 'Medium' },
        { text: 'Microsoft Outlook inbox rate is slightly low. Pause sending to MS domains for 24h.', action: 'PAUSE_MS', priority: 'Medium' }
      ] : [
        { text: 'CRITICAL: Domain is listed on a blacklist. Pause all warm-up activity immediately.', action: 'PAUSE_ALL', priority: 'High' },
        { text: 'Fix DKIM configuration. The selector "default" is failing validation.', action: 'OPTIMIZE_AUTH', priority: 'High' }
      ],
      
      history: {
        previousScore: Math.max(0, baseHealth - 8),
        delta: '+8'
      }
    };
  },

  applyAction: async (action, currentData) => {
    await delay(1200);
    // Simulate an improved state
    let newHealth = Math.min(99, currentData.overview.healthScore + 15);
    let newStage = Math.min(5, currentData.overview.warmupStage + 1);
    
    return {
      ...currentData,
      overview: {
        ...currentData.overview,
        healthScore: newHealth,
        riskLevel: 'Low Risk',
        warmupStage: newStage,
        inboxRate: (newHealth * 0.95).toFixed(1),
        spamRate: (100 - newHealth * 0.95).toFixed(1),
      },
      diagnostics: {
        spf: { status: 'Pass', text: 'Valid record found' },
        dkim: { status: 'Pass', text: 'Signature valid' },
        dmarc: { status: 'Pass', text: 'Policy p=quarantine' },
        blacklist: { status: 'Clear', text: 'Not listed on any major blacklists' },
      },
      providers: currentData.providers.map(p => ({
        ...p,
        inbox: Math.min(100, p.inbox + 20),
        spam: Math.max(0, p.spam - 20),
        status: 'Excellent'
      })),
      recommendations: [
        { text: 'Optimization successful. Continue standard warm-up protocols.', action: null, priority: 'Low' }
      ],
      history: {
        previousScore: currentData.overview.healthScore,
        delta: `+${newHealth - currentData.overview.healthScore}`
      }
    };
  }
};
