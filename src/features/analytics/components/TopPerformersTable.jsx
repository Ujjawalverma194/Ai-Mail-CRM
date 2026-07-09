import React from 'react';
import Card from '../../../components/ui/Card';

export default function TopPerformersTable({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <Card style={{ overflow: 'hidden' }}>
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Top Performing Campaigns</h3>
      </div>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-divider)' }}>
              <th style={{ padding: '12px var(--space-20)', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Campaign Name</th>
              <th style={{ padding: '12px var(--space-20)', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Open Rate</th>
              <th style={{ padding: '12px var(--space-20)', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Click Rate</th>
              <th style={{ padding: '12px var(--space-20)', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid var(--border-divider)' }}>
                <td style={{ padding: '16px var(--space-20)', fontWeight: 500, color: 'var(--text-primary)' }}>{row.name}</td>
                <td style={{ padding: '16px var(--space-20)', color: 'var(--text-secondary)' }}>{row.openRate}%</td>
                <td style={{ padding: '16px var(--space-20)', color: 'var(--text-secondary)' }}>{row.clickRate}%</td>
                <td style={{ padding: '16px var(--space-20)', color: 'var(--color-success)', fontWeight: 500 }}>${row.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
