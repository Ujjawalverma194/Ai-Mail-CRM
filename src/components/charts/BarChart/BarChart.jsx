import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './BarChart.css';

const BarChart = ({ data, dataKey, xKey, color = "var(--color-primary)", height = 300 }) => {
  return (
    <div className="recharts-wrapper" style={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
          <XAxis 
            dataKey={xKey} 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-divider)', borderRadius: 'var(--radius-cards)', color: 'var(--text-primary)' }}
            itemStyle={{ color: 'var(--text-primary)' }}
            cursor={{ fill: 'var(--bg-main)' }}
          />
          <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} barSize={32} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;
