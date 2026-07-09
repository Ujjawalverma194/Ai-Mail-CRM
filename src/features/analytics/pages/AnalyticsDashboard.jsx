import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import { analyticsService } from '../services/analyticsService';

import KPIGrid from '../components/KPIGrid';
import EmailPerformanceChart from '../components/charts/EmailPerformanceChart';
import DeviceDistributionChart from '../components/charts/DeviceDistributionChart';
import CountryDistribution from '../components/CountryDistribution';
import AIInsightsCard from '../components/AIInsightsCard';
import TopPerformersTable from '../components/TopPerformersTable';

export default function AnalyticsDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30d'); // 7d, 30d, 90d, 1y

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const res = await analyticsService.getDashboardData(dateRange);
      setData(res);
      setLoading(false);
    };
    fetch();
  }, [dateRange]);

  const headerActions = (
    <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-buttons)', padding: '4px' }}>
      <Calendar size={16} className="text-muted" style={{ margin: '0 8px' }} />
      {['7d', '30d', '90d', '1y'].map(range => (
        <button
          key={range}
          onClick={() => setDateRange(range)}
          style={{
            padding: '6px 12px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: dateRange === range ? 'var(--bg-main)' : 'transparent',
            color: dateRange === range ? 'var(--text-primary)' : 'var(--text-muted)',
            boxShadow: dateRange === range ? 'var(--shadow-sm)' : 'none',
            fontWeight: dateRange === range ? 500 : 400,
            cursor: 'pointer',
            fontSize: '0.875rem'
          }}
        >
          {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : range === '90d' ? '90 Days' : '1 Year'}
        </button>
      ))}
    </div>
  );

  if (loading) {
    return (
      <PageWrapper title="Analytics & Insights" subtitle="Loading your data..." actions={headerActions}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
          {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: '120px', borderRadius: 'var(--radius-cards)' }} />)}
        </div>
        <div className="skeleton" style={{ height: '400px', borderRadius: 'var(--radius-cards)', marginBottom: 'var(--space-24)' }} />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper 
      title="Analytics & Insights" 
      subtitle="Understand your campaign performance and audience engagement."
      actions={headerActions}
    >
      
      <KPIGrid summary={data.kpiSummary} />

      {/* Main Chart + AI Insights Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
        <EmailPerformanceChart data={data.trendData} />
        <AIInsightsCard insights={data.insights} />
      </div>

      {/* Demographics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
        <DeviceDistributionChart data={data.deviceData} />
        <CountryDistribution data={data.countryData} />
      </div>

      {/* Tables Row */}
      <div style={{ marginBottom: 'var(--space-24)' }}>
        <TopPerformersTable data={data.topCampaigns} />
      </div>

    </PageWrapper>
  );
}
