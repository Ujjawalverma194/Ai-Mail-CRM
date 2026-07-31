const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockSmtpService = {
  getInfrastructure: async () => {
    await delay(300);
    return {
      providers: ['Amazon SES', 'SendGrid', 'Mailgun', 'SMTP2GO', 'Custom Postfix'],
      pools: ['Marketing Pool A', 'Transactional Pool', 'Cold Outreach Pool'],
      domains: ['globex.com', 'stark.io', 'acme.co'],
      ips: ['192.168.1.1 (Dedicated)', '10.0.0.5 (Shared)', '172.16.0.2 (Dedicated)'],
      regions: ['US-East', 'US-West', 'EU-Central', 'AP-South']
    };
  },

  getTelemetry: async (filter) => {
    await delay(700);

    const isHighLoad = filter?.provider === 'Amazon SES';

    return {
      overview: {
        healthScore: isHighLoad ? 72 : 98,
        queueSize: isHighLoad ? 14500 : 120,
        emailsPerMinute: isHighLoad ? 1250 : 450,
        avgLatency: isHighLoad ? '850ms' : '120ms',
        deliverySuccess: isHighLoad ? '92.5%' : '99.8%',
        connectionFailures: isHighLoad ? 45 : 0
      },

      charts: {
        throughput: [
          { time: '10:00', sent: 120, queued: 10 },
          { time: '10:05', sent: 250, queued: 15 },
          { time: '10:10', sent: 300, queued: 20 },
          { time: '10:15', sent: 450, queued: 50 },
          { time: '10:20', sent: isHighLoad ? 800 : 500, queued: isHighLoad ? 5000 : 40 },
          { time: '10:25', sent: isHighLoad ? 1250 : 480, queued: isHighLoad ? 14500 : 30 }
        ],
        latency: [
          { time: '10:00', ms: 110 },
          { time: '10:05', ms: 115 },
          { time: '10:10', ms: 125 },
          { time: '10:15', ms: 140 },
          { time: '10:20', ms: isHighLoad ? 450 : 130 },
          { time: '10:25', ms: isHighLoad ? 850 : 120 }
        ]
      },

      providers: [
        { name: 'Amazon SES', health: isHighLoad ? 65 : 99, latency: isHighLoad ? '850ms' : '110ms', queue: isHighLoad ? '14.5k' : '0', success: isHighLoad ? '92.5%' : '99.9%', status: isHighLoad ? 'Degraded' : 'Operational' },
        { name: 'SendGrid', health: 98, latency: '135ms', queue: '12', success: '99.5%', status: 'Operational' },
        { name: 'Mailgun', health: 95, latency: '150ms', queue: '105', success: '98.2%', status: 'Operational' },
        { name: 'SMTP2GO', health: 100, latency: '95ms', queue: '0', success: '100%', status: 'Operational' }
      ],

      queues: {
        pending: isHighLoad ? 14500 : 120,
        retry: isHighLoad ? 1200 : 5,
        processing: 450,
        failed: isHighLoad ? 350 : 2
      },

      auth: {
        spf: { status: 'Pass', lastChecked: '5 mins ago', health: 100 },
        dkim: { status: 'Pass', lastChecked: '5 mins ago', health: 100 },
        dmarc: { status: 'Pass', lastChecked: '5 mins ago', health: 100 },
        tls: { status: 'Active (v1.3)', lastChecked: '1 min ago', health: 100 },
        apiKeys: { status: isHighLoad ? 'Rate Limited' : 'Valid', lastChecked: 'Just now', health: isHighLoad ? 60 : 100 }
      },

      regions: [
        { name: 'US-East (N. Virginia)', latency: isHighLoad ? '950ms' : '110ms', traffic: '65%', health: isHighLoad ? 50 : 98, status: isHighLoad ? 'Warning' : 'Healthy' },
        { name: 'EU-Central (Frankfurt)', latency: '145ms', traffic: '20%', health: 99, status: 'Healthy' },
        { name: 'AP-South (Mumbai)', latency: '210ms', traffic: '15%', health: 95, status: 'Healthy' }
      ],
      
      alerts: isHighLoad ? [
        { title: 'Queue Backup Detected', message: 'Amazon SES queue size exceeded 10,000 messages.', severity: 'High' },
        { title: 'API Rate Limiting', message: 'Send quota exceeded in US-East region.', severity: 'High' },
        { title: 'Latency Spike', message: 'Average connection latency increased by 600%.', severity: 'Medium' }
      ] : [],

      copilot: {
        riskLevel: isHighLoad ? 'High' : 'Low',
        predictedCapacity: isHighLoad ? 'Exceeded' : 'Stable (35% utilized)',
        serverStability: isHighLoad ? 'Unstable' : 'Excellent',
        recommendations: isHighLoad ? [
          { text: 'Amazon SES queue is severely backed up. Temporarily route transactional traffic to SendGrid to relieve pressure.', action: 'ROUTE_SENDGRID', priority: 'High', impact: 'Reduces queue by 80%.' },
          { text: 'Increase connection pooling limits for US-East region.', action: 'INCREASE_POOL', priority: 'Medium', impact: 'Improves throughput by 15%.' }
        ] : [
          { text: 'Infrastructure is operating at peak efficiency. No immediate actions required.', action: null, priority: 'Low', impact: 'None' }
        ]
      }
    };
  },

  applyAction: async (action, currentData) => {
    await delay(2000);
    // Simulate resolution of high load
    return {
      ...currentData,
      overview: {
        ...currentData.overview,
        healthScore: 99,
        queueSize: 45,
        emailsPerMinute: 850,
        avgLatency: '115ms',
        deliverySuccess: '99.9%',
        connectionFailures: 0
      },
      providers: currentData.providers.map(p => 
        p.name === 'Amazon SES' ? { ...p, health: 99, latency: '110ms', queue: '0', success: '99.9%', status: 'Operational' } : p
      ),
      queues: {
        pending: 45,
        retry: 0,
        processing: 850,
        failed: 0
      },
      auth: {
        ...currentData.auth,
        apiKeys: { status: 'Valid', lastChecked: 'Just now', health: 100 }
      },
      regions: currentData.regions.map(r => 
        r.name === 'US-East (N. Virginia)' ? { ...r, latency: '110ms', health: 98, status: 'Healthy' } : r
      ),
      alerts: [],
      copilot: {
        riskLevel: 'Low',
        predictedCapacity: 'Stable (45% utilized)',
        serverStability: 'Excellent',
        recommendations: [
           { text: 'Traffic successfully balanced across redundant providers. Queues have drained.', action: null, priority: 'Low', impact: 'None' }
        ]
      }
    };
  }
};
