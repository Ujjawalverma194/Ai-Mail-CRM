import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Rocket, CheckCircle2, AlertTriangle, TrendingUp, BarChart4, Target } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ExecutiveDashboard({ data }) {
  if (!data) return null;

  const renderScorecardItem = (label, dataObj) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--bg-main)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
      <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{dataObj.status}</span>
        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: dataObj.score >= 90 ? 'var(--color-success)' : 'var(--color-warning)' }}>
          {dataObj.score}/100
        </span>
      </div>
    </div>
  );

  return (
    <div style={{ padding: '24px', height: '100%', overflowY: 'auto' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart4 size={28} color="var(--color-primary)" />
          Executive Intelligence Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Strategic oversight and predictive analytics.</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Revenue Forecast', value: data.kpis.revenueForecast, icon: DollarSign, color: 'var(--color-success)' },
          { label: 'Pipeline Value', value: data.kpis.pipelineValue, icon: TrendingUp, color: 'var(--color-primary)' },
          { label: 'Campaign ROI', value: data.kpis.campaignRoi, icon: Rocket, color: 'var(--color-success)' },
          { label: 'Platform Health', value: data.kpis.executiveHealthScore, suffix: '/100', icon: CheckCircle2, color: 'var(--color-primary)' },
        ].map((kpi, index) => (
          <motion.div 
            key={kpi.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>{kpi.label}</span>
              <div style={{ background: `color-mix(in srgb, ${kpi.color} 15%, transparent)`, padding: '6px', borderRadius: '8px' }}>
                <kpi.icon size={16} color={kpi.color} />
              </div>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {kpi.value}<span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>{kpi.suffix}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '16px', marginBottom: '24px' }}>
        
        {/* Revenue Forecast Trend */}
        <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>Revenue Forecast Trend</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', background: 'var(--color-primary-light)', padding: '4px 8px', borderRadius: '4px', fontWeight: 600 }}>AI Predicted</span>
          </div>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.revenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
                  itemStyle={{ fontSize: '0.875rem' }}
                />
                <Area type="monotone" dataKey="actual" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" name="Actual Revenue" />
                <Area type="monotone" dataKey="forecast" stroke="var(--color-success)" strokeWidth={3} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" name="Predicted Revenue" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROI Waterfall */}
        <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>
            ROI Waterfall
          </h3>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.roiWaterfall} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} interval={0} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-main)' }}
                  contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {data.roiWaterfall.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.isTotal ? 'var(--color-primary)' : entry.value < 0 ? 'var(--color-danger)' : 'var(--color-success)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Enterprise Scorecard & Executive Timeline */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        
        {/* Executive Scorecard */}
        <div style={{ background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Enterprise Scorecard</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {renderScorecardItem('Revenue & Growth', data.scorecard.revenue)}
            {renderScorecardItem('Sales Pipeline', data.scorecard.sales)}
            {renderScorecardItem('Marketing ROI', data.scorecard.marketing)}
            {renderScorecardItem('Brand Trust', data.scorecard.brand)}
            {renderScorecardItem('Compliance AI', data.scorecard.compliance)}
            {renderScorecardItem('Infrastructure', data.scorecard.infrastructure)}
          </div>
        </div>

        {/* Executive Timeline */}
        <div style={{ background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Strategic Timeline</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {data.timelineEvents.map((event, index) => (
              <div key={event.id} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                {/* Line */}
                {index !== data.timelineEvents.length - 1 && (
                  <div style={{ position: 'absolute', left: '11px', top: '24px', bottom: '-8px', width: '2px', background: event.status === 'completed' ? 'var(--color-primary)' : 'var(--border-color)' }} />
                )}
                
                {/* Dot */}
                <div style={{ marginTop: '4px', zIndex: 1 }}>
                  {event.status === 'completed' ? (
                    <div style={{ background: 'var(--bg-surface)' }}>
                      <CheckCircle2 size={24} color="var(--color-primary)" fill="var(--color-primary-light)" />
                    </div>
                  ) : (
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--border-color)', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Target size={14} color="var(--text-muted)" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingBottom: '24px' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, color: event.status === 'completed' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {event.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{event.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
