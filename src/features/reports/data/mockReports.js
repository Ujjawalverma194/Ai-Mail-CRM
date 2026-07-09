export const REPORT_CATEGORIES = [
  'All',
  'Campaign Performance',
  'Audience Growth',
  'Deliverability',
  'Automation Performance',
  'Revenue & ROI'
];

const generateReports = () => {
  const reports = [];
  const categories = REPORT_CATEGORIES.filter(c => c !== 'All');
  
  for (let i = 1; i <= 30; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    reports.push({
      id: "rpt-" + i,
      name: category + " - Q" + (Math.floor(Math.random() * 4) + 1) + " Summary",
      category: category,
      author: Math.random() > 0.5 ? "John Doe" : "System",
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
      isFavorite: Math.random() > 0.8,
      isScheduled: Math.random() > 0.7,
      type: ['line', 'bar', 'pie'][Math.floor(Math.random() * 3)]
    });
  }

  // Prepend a few curated ones
  reports.unshift({ id: 'rpt-v1', name: 'Black Friday Campaign Deep Dive', category: 'Campaign Performance', author: 'Jane Smith', createdAt: new Date().toISOString(), isFavorite: true, isScheduled: false, type: 'bar' });
  reports.unshift({ id: 'rpt-v2', name: 'Weekly Audience Growth', category: 'Audience Growth', author: 'System', createdAt: new Date().toISOString(), isFavorite: true, isScheduled: true, type: 'line' });
  
  return reports;
};

export const mockReports = generateReports();

export const mockScheduledReports = [
  { id: 'sch-1', reportName: 'Weekly Audience Growth', frequency: 'Weekly (Monday, 9:00 AM)', recipients: 'marketing@company.com', format: 'PDF', status: 'Active' },
  { id: 'sch-2', reportName: 'Monthly Deliverability Audit', frequency: 'Monthly (1st, 10:00 AM)', recipients: 'admin@company.com, it@company.com', format: 'CSV', status: 'Active' },
  { id: 'sch-3', reportName: 'Daily Sales & Revenue', frequency: 'Daily (5:00 PM)', recipients: 'sales@company.com', format: 'Excel', status: 'Paused' }
];

export const generatePreviewData = (type) => {
  const data = [];
  if (type === 'line' || type === 'area' || type === 'bar') {
    for (let i=1; i<=7; i++) {
      data.push({
        name: 'Day ' + i,
        metricA: Math.floor(Math.random() * 5000),
        metricB: Math.floor(Math.random() * 3000)
      });
    }
  } else if (type === 'pie' || type === 'donut') {
    data.push(
      { name: 'Segment 1', value: 400, color: '#3b82f6' },
      { name: 'Segment 2', value: 300, color: '#10b981' },
      { name: 'Segment 3', value: 300, color: '#8b5cf6' },
      { name: 'Segment 4', value: 200, color: '#f59e0b' }
    );
  }
  return data;
};
