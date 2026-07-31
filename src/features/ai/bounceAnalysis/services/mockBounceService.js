const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockBounceService = {
  getFilters: async () => {
    await delay(200);
    return {
      campaigns: ['Q3 Product Launch', 'Enterprise Nurture', 'Welcome Series', 'Webinar Invite'],
      mailboxes: ['marketing@globex.com', 'sales@globex.com', 'newsletter@stark.io'],
      domains: ['globex.com', 'stark.io', 'acme.co'],
      categories: [
        { name: 'Hard Bounce', count: 145 },
        { name: 'Soft Bounce', count: 320 },
        { name: 'Spam Block', count: 85 },
        { name: 'Mailbox Full', count: 42 },
        { name: 'Invalid Address', count: 110 }
      ]
    };
  },

  getAnalysis: async (filters) => {
    await delay(600);

    // Dynamic mock response based on filters
    const isHighRisk = filters?.category === 'Spam Block';
    
    const baseTotal = 50000;
    const bounced = isHighRisk ? 85 : 702;
    
    return {
      overview: {
        totalEmails: baseTotal,
        delivered: baseTotal - bounced,
        bounced: bounced,
        hardBounceRate: (145 / baseTotal * 100).toFixed(2),
        softBounceRate: (320 / baseTotal * 100).toFixed(2),
        recoveryRate: '45%',
        healthScore: isHighRisk ? 58 : 94,
        riskLevel: isHighRisk ? 'Critical' : 'Low',
        primaryCause: isHighRisk ? 'Content flagged as spam' : 'Invalid Recipient Addresses'
      },
      
      charts: {
        trend: [
          { day: 'Mon', hard: 20, soft: 45, spam: 5 },
          { day: 'Tue', hard: 25, soft: 50, spam: 10 },
          { day: 'Wed', hard: 15, soft: 40, spam: 45 },
          { day: 'Thu', hard: 30, soft: 60, spam: 15 },
          { day: 'Fri', hard: 22, soft: 48, spam: 5 },
          { day: 'Sat', hard: 10, soft: 20, spam: 2 },
          { day: 'Sun', hard: 23, soft: 57, spam: 3 }
        ],
        distribution: [
          { name: 'Hard', value: 145 },
          { name: 'Soft', value: 320 },
          { name: 'Spam', value: 85 },
          { name: 'Full', value: 42 },
          { name: 'Invalid', value: 110 }
        ]
      },

      providers: [
        { name: 'Google Workspace', bounceRate: '0.8%', inboxRate: '98.5%', status: 'Healthy' },
        { name: 'Microsoft Outlook', bounceRate: isHighRisk ? '4.2%' : '1.2%', inboxRate: isHighRisk ? '82.0%' : '95.0%', status: isHighRisk ? 'Warning' : 'Healthy' },
        { name: 'Yahoo', bounceRate: '1.5%', inboxRate: '96.2%', status: 'Healthy' },
        { name: 'Apple Mail', bounceRate: '0.5%', inboxRate: '99.0%', status: 'Healthy' }
      ],

      recovery: {
        recoverable: 362,
        permanent: 255,
        inQueue: 140,
        suppressed: 255
      },

      bounces: [
        { id: 'b1', recipient: 'john.doe@invalid-domain.com', provider: 'Unknown', campaign: 'Q3 Product Launch', type: 'Hard Bounce', reason: 'NXDOMAIN', timestamp: '10 mins ago', status: 'Failed', smtp: '550 5.1.2 The domain specified in the recipient address does not exist or has no DNS record.', suggestion: 'Remove email from list immediately.' },
        { id: 'b2', recipient: 'sarah.j@outlook.com', provider: 'Microsoft', campaign: 'Enterprise Nurture', type: 'Spam Block', reason: 'Content Filter', timestamp: '1 hour ago', status: 'Failed', smtp: '550 5.7.1 Message rejected due to content restrictions (Spam Filter).', suggestion: 'Review email content for trigger words.' },
        { id: 'b3', recipient: 'marketing@smallbiz.co', provider: 'Google', campaign: 'Welcome Series', type: 'Soft Bounce', reason: 'Mailbox Full', timestamp: '2 hours ago', status: 'Retrying', smtp: '452 4.2.2 The email account that you tried to reach is over quota.', suggestion: 'Retry delivery after 24 hours.' },
        { id: 'b4', recipient: 'admin@acme.com', provider: 'Microsoft', campaign: 'Webinar Invite', type: 'Soft Bounce', reason: 'Rate Limited', timestamp: '5 hours ago', status: 'Retrying', smtp: '451 4.7.500 Server busy. Please try again later.', suggestion: 'Automatically added to retry queue with exponential backoff.' },
        { id: 'b5', recipient: 'info@fake-email.xyz', provider: 'Unknown', campaign: 'Q3 Product Launch', type: 'Invalid Address', reason: 'User Unknown', timestamp: '1 day ago', status: 'Failed', smtp: '550 5.1.1 The email account that you tried to reach does not exist.', suggestion: 'Added to suppression list.' }
      ],

      recommendations: isHighRisk ? [
        { text: 'Microsoft Outlook is actively throttling your traffic due to spam complaints. Pause sending to outlook.com domains immediately.', action: 'PAUSE_MS', priority: 'High', impact: 'Prevents domain blacklisting.' },
        { text: 'Review the content of "Enterprise Nurture" campaign for spam triggers.', action: 'SCAN_CONTENT', priority: 'Medium', impact: 'Increases inbox placement by 15%.' }
      ] : [
        { text: 'Automatically remove 255 permanent failures (Hard Bounces & Invalid Addresses) to protect sender reputation.', action: 'CLEAN_LIST', priority: 'High', impact: 'Improves Health Score by 8 points.' },
        { text: 'Retry 140 soft bounces (Mailbox Full & Rate Limited) using exponential backoff.', action: 'RETRY_QUEUE', priority: 'Medium', impact: 'Recovers approx 45% of failed deliveries.' }
      ],

      history: {
        previousBounceRate: '2.4%',
        currentBounceRate: isHighRisk ? '3.8%' : '1.4%',
        delta: isHighRisk ? '+1.4%' : '-1.0%'
      }
    };
  },

  applyAction: async (action, currentData) => {
    await delay(1500);
    // Simulate improved state after applying recommendation
    return {
      ...currentData,
      overview: {
        ...currentData.overview,
        healthScore: 98,
        riskLevel: 'Low',
        primaryCause: 'None (Healthy)'
      },
      providers: currentData.providers.map(p => ({
        ...p,
        bounceRate: '0.5%',
        inboxRate: '99.0%',
        status: 'Healthy'
      })),
      recommendations: [
        { text: 'Optimization successful. Deliverability metrics are stable.', action: null, priority: 'Low', impact: 'None' }
      ],
      history: {
        previousBounceRate: currentData.overview.hardBounceRate,
        currentBounceRate: '0.8%',
        delta: '-0.6%'
      }
    };
  }
};
