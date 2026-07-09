// Generate 30 days of trend data
export const generateTrendData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    
    // Generate realistic fluctuating data
    const sent = Math.floor(Math.random() * 50000) + 10000;
    const delivered = sent - Math.floor(sent * (Math.random() * 0.05)); // 0-5% bounce
    const opened = Math.floor(delivered * (Math.random() * 0.4 + 0.15)); // 15-55% open rate
    const clicked = Math.floor(opened * (Math.random() * 0.15 + 0.02)); // 2-17% click rate
    
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sent,
      delivered,
      opened,
      clicked,
      revenue: Math.floor(clicked * (Math.random() * 12 + 2)) // $2-14 per click avg
    });
  }
  return data;
};

export const DEVICE_DATA = [
  { name: 'Mobile', value: 55, color: '#3b82f6' }, // blue-500
  { name: 'Desktop', value: 35, color: '#10b981' }, // emerald-500
  { name: 'Tablet', value: 10, color: '#8b5cf6' }  // violet-500
];

export const COUNTRY_DATA = [
  { country: 'United States', code: 'US', percentage: 45, users: 125430 },
  { country: 'United Kingdom', code: 'GB', percentage: 18, users: 48920 },
  { country: 'Canada', code: 'CA', percentage: 12, users: 32410 },
  { country: 'Australia', code: 'AU', percentage: 8, users: 21850 },
  { country: 'Germany', code: 'DE', percentage: 5, users: 15400 }
];

export const TOP_CAMPAIGNS = [
  { id: 'c1', name: 'Black Friday Mega Sale', openRate: 45.2, clickRate: 12.4, revenue: 124500 },
  { id: 'c2', name: 'Welcome Series - Email 1', openRate: 68.9, clickRate: 22.1, revenue: 45000 },
  { id: 'c3', name: 'Product Launch: AI Writer', openRate: 52.4, clickRate: 15.8, revenue: 89000 },
  { id: 'c4', name: 'Monthly Newsletter - Oct', openRate: 34.1, clickRate: 4.2, revenue: 12000 }
];

export const KPI_SUMMARY = {
  totalSent: 1245890,
  sentTrend: '+12.5%',
  avgOpenRate: 34.2,
  openTrend: '+2.1%',
  avgClickRate: 4.8,
  clickTrend: '-0.4%',
  totalRevenue: 452890,
  revenueTrend: '+18.2%'
};

export const AI_INSIGHTS = [
  { type: 'positive', message: 'Campaigns sent between 9 AM and 11 AM EST show a 15% higher open rate.' },
  { type: 'warning', message: 'Your "Re-engagement" campaign has a higher than average bounce rate (5.2%). Consider cleaning the list.' },
  { type: 'suggestion', message: 'Subject lines containing emojis resulted in a 4% lift in CTR this week.' }
];
