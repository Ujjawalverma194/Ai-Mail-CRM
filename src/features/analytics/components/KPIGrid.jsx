import React from 'react';
import { ArrowUpRight, ArrowDownRight, Mail, MousePointerClick, Eye, DollarSign } from 'lucide-react';
import Card from '../../../components/ui/Card';

const kpiConfig = [
  { key: 'totalSent', label: 'Total Sent', icon: Mail, formatter: (val) => val.toLocaleString() },
  { key: 'avgOpenRate', label: 'Avg Open Rate', icon: Eye, formatter: (val) => val.toFixed(1) + '%' },
  { key: 'avgClickRate', label: 'Avg Click Rate', icon: MousePointerClick, formatter: (val) => val.toFixed(1) + '%' },
  { key: 'totalRevenue', label: 'Total Revenue', icon: DollarSign, formatter: (val) => '$' + val.toLocaleString() }
];

export default function KPIGrid({ summary }) {
  if (!summary) return null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
      {kpiConfig.map((kpi, idx) => {
        const trendKey = kpi.key.replace('total', '').replace('avg', '').toLowerCase() + 'Trend';
        // Basic mapping for trend keys since our object keys are slightly different
        let actualTrendKey = '';
        if (kpi.key === 'totalSent') actualTrendKey = 'sentTrend';
        if (kpi.key === 'avgOpenRate') actualTrendKey = 'openTrend';
        if (kpi.key === 'avgClickRate') actualTrendKey = 'clickTrend';
        if (kpi.key === 'totalRevenue') actualTrendKey = 'revenueTrend';

        const trendValue = summary[actualTrendKey] || '+0%';
        const isPositive = trendValue.startsWith('+');
        const Icon = kpi.icon;

        return (
          <Card key={idx} style={{ padding: 'var(--space-20)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-16)' }}>
              <div>
                <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>{kpi.label}</p>
                <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-primary)' }}>{kpi.formatter(summary[kpi.key])}</h3>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: '8px', backgroundColor: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                <Icon size={20} />
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', color: isPositive ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 500 }}>
                {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {trendValue}
              </span>
              <span className="text-muted">vs last period</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
