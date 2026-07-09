import React from 'react';
import { Users, Mail, MousePointerClick, Activity } from 'lucide-react';
import StatCard from '../../../components/layout/StatCard';
import Flex from '../../../components/layout/Flex';

const mockKpis = [
  { title: "Total Contacts", value: "24,592", icon: Users, trend: "up", trendValue: "+12.5%", colorClass: "text-primary" },
  { title: "Emails Sent (30d)", value: "142,394", icon: Mail, trend: "up", trendValue: "+8.2%", colorClass: "text-info" },
  { title: "Avg. Open Rate", value: "24.8%", icon: Activity, trend: "up", trendValue: "+2.4%", colorClass: "text-success" },
  { title: "Avg. Click Rate", value: "3.2%", icon: MousePointerClick, trend: "down", trendValue: "-0.4%", colorClass: "text-warning" }
];

export default function DashboardKPIs({ loading }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-24)' }}>
      {mockKpis.map((kpi, idx) => (
        <StatCard 
          key={idx}
          loading={loading}
          title={kpi.title}
          value={kpi.value}
          icon={kpi.icon}
          trend={kpi.trend}
          trendValue={kpi.trendValue}
          colorClass={kpi.colorClass}
        />
      ))}
    </div>
  );
}
