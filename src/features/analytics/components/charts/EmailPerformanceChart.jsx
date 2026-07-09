import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../../../../components/ui/Card';

export default function EmailPerformanceChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <Card style={{ padding: 'var(--space-24)', height: '400px', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1.125rem' }}>Email Performance Trend</h3>
      <div style={{ flex: 1, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorClicked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} tickFormatter={(val) => val >= 1000 ? (val/1000).toFixed(0) + 'k' : val} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-divider)', boxShadow: 'var(--shadow-md)' }}
              itemStyle={{ fontSize: '0.875rem' }}
              labelStyle={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px' }}
            />
            <Area type="monotone" dataKey="sent" name="Sent" stroke="#94a3b8" fillOpacity={1} fill="url(#colorSent)" strokeWidth={2} />
            <Area type="monotone" dataKey="opened" name="Opened" stroke="#3b82f6" fillOpacity={1} fill="url(#colorOpened)" strokeWidth={2} />
            <Area type="monotone" dataKey="clicked" name="Clicked" stroke="#10b981" fillOpacity={1} fill="url(#colorClicked)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
