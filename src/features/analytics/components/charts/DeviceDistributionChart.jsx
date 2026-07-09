import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../../../../components/ui/Card';

export default function DeviceDistributionChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <Card style={{ padding: 'var(--space-24)', height: '400px', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1.125rem' }}>Device Distribution</h3>
      <div style={{ flex: 1, width: '100%', position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-divider)', boxShadow: 'var(--shadow-md)' }}
              itemStyle={{ fontSize: '0.875rem' }}
              formatter={(value) => value + '%'}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Custom Legend inside the donut hole or below */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-16)', marginTop: 'var(--space-16)' }}>
          {data.map((entry, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: entry.color }}></div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{entry.name} ({entry.value}%)</span>
            </div>
          ))}
        </div>

      </div>
    </Card>
  );
}
