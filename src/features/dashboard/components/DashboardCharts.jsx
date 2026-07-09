import React from 'react';
import AreaChart from '../../../components/charts/AreaChart';
import DonutChart from '../../../components/charts/DonutChart';
import Card from '../../../components/ui/Card';

const mockPerformanceData = [
  { name: 'Mon', opens: 4000, clicks: 2400 },
  { name: 'Tue', opens: 3000, clicks: 1398 },
  { name: 'Wed', opens: 2000, clicks: 9800 },
  { name: 'Thu', opens: 2780, clicks: 3908 },
  { name: 'Fri', opens: 1890, clicks: 4800 },
  { name: 'Sat', opens: 2390, clicks: 3800 },
  { name: 'Sun', opens: 3490, clicks: 4300 },
];

const mockDeviceData = [
  { name: 'Mobile', value: 45 },
  { name: 'Desktop', value: 35 },
  { name: 'Tablet', value: 20 },
];

export default function DashboardCharts({ loading }) {
  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-24)' }}>
        <Card style={{ height: '350px', background: 'var(--bg-surface)' }} className="skeleton" />
        <Card style={{ height: '350px', background: 'var(--bg-surface)' }} className="skeleton" />
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-24)' }}>
      
      <Card style={{ padding: 'var(--space-20)' }}>
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>Engagement Overview</h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Open rates over the last 7 days</p>
        </div>
        <AreaChart 
          data={mockPerformanceData} 
          dataKey="opens" 
          xKey="name" 
          color="var(--color-primary)" 
          height={280} 
        />
      </Card>

      <Card style={{ padding: 'var(--space-20)' }}>
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>Device Distribution</h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Where users open your emails</p>
        </div>
        <DonutChart 
          data={mockDeviceData} 
          height={280} 
        />
      </Card>

    </div>
  );
}
