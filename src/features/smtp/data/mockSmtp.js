export const MOCK_PROVIDERS = [
  { id: 'p1', name: 'Primary SendGrid', provider: 'SendGrid', host: 'smtp.sendgrid.net', status: 'Active', isDefault: true, dailyLimit: 100000 },
  { id: 'p2', name: 'Backup AWS SES', provider: 'Amazon SES', host: 'email-smtp.us-east-1.amazonaws.com', status: 'Active', isDefault: false, dailyLimit: 50000 },
  { id: 'p3', name: 'Legacy Mailgun', provider: 'Mailgun', host: 'smtp.mailgun.org', status: 'Inactive', isDefault: false, dailyLimit: 10000 },
  { id: 'p4', name: 'Internal Exchange', provider: 'Custom SMTP', host: 'mail.company.local', status: 'Failed', isDefault: false, dailyLimit: 5000 },
  { id: 'p5', name: 'Transactional Postmark', provider: 'Postmark', host: 'smtp.postmarkapp.com', status: 'Active', isDefault: false, dailyLimit: 20000 }
];

export const MOCK_DOMAINS = [
  { id: 'd1', domain: 'company.com', status: 'Verified', spf: 'Verified', dkim: 'Verified', dmarc: 'Verified' },
  { id: 'd2', domain: 'marketing.company.com', status: 'Pending', spf: 'Verified', dkim: 'Pending', dmarc: 'Missing' },
  { id: 'd3', domain: 'updates.company.com', status: 'Failed', spf: 'Failed', dkim: 'Verified', dmarc: 'Missing' }
];

const generateLogs = () => {
  const logs = [];
  const statuses = ['Delivered', 'Delivered', 'Delivered', 'Delivered', 'Bounced', 'Failed'];
  
  for(let i=1; i<=100; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    logs.push({
      id: `log-${i}`,
      recipient: `user${i}@example.com`,
      subject: Math.random() > 0.5 ? 'Your Monthly Invoice' : 'Welcome to the Platform',
      provider: Math.random() > 0.7 ? 'AWS SES' : 'SendGrid',
      campaign: Math.random() > 0.5 ? 'Transactional' : 'Newsletter Oct',
      status: status,
      sentTime: new Date(Date.now() - Math.floor(Math.random() * 86400000)).toISOString(),
      opens: status === 'Delivered' ? (Math.random() > 0.5 ? 1 : 0) : 0,
      clicks: 0
    });
  }
  return logs.sort((a,b) => new Date(b.sentTime) - new Date(a.sentTime));
};

export const MOCK_LOGS = generateLogs();

export const HEALTH_METRICS = {
  serverStatus: 'Operational',
  uptime: '99.99%',
  latency: '42ms',
  dailyUsage: 45230,
  dailyLimit: 100000,
  deliveryRate: 98.4,
  bounceRate: 1.2
};
