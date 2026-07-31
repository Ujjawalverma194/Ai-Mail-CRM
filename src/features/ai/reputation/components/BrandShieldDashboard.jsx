import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, MailCheck, AlertTriangle, ChevronRight, Globe, Lock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function BrandShieldDashboard({ data }) {
  if (!data) return null;

  return (
    <div style={{ padding: '24px', height: '100%', overflowY: 'auto' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={28} color="var(--color-primary)" />
          Brand Shield Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Continuous reputation monitoring and proactive threat mitigation.</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Overall Reputation', value: data.kpis.overallScore, suffix: '/100', icon: Activity, color: 'var(--color-success)' },
          { label: 'Complaint Rate', value: data.kpis.spamComplaintRate, icon: AlertTriangle, color: 'var(--color-warning)' },
          { label: 'Inbox Placement', value: data.kpis.inboxPlacement, icon: MailCheck, color: 'var(--color-primary)' },
          { label: 'Auth Health', value: data.kpis.authHealth, icon: Lock, color: 'var(--color-success)' },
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
              <kpi.icon size={16} color={kpi.color} />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {kpi.value}<span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>{kpi.suffix}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '24px' }}>
        
        {/* Reputation Trend */}
        <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Reputation Trend</h3>
          <div style={{ height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} domain={['dataMin - 10', 'dataMax + 5']} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
                  itemStyle={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}
                />
                <Area type="monotone" dataKey="score" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Health Map / Cards */}
        <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Globe size={16} color="var(--text-secondary)" /> Regional Health
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '200px', overflowY: 'auto', paddingRight: '8px' }}>
            {data.globalHealth.map((region, i) => (
              <div key={region.region} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: i !== data.globalHealth.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>{region.region}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Inbox: {region.inbox}</div>
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: region.health > 90 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                  {region.health}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Incident Center */}
      <div style={{ background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Active Incidents</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>3 incidents requiring attention</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead>
            <tr style={{ background: 'var(--bg-main)', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>ID</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Severity</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Domain</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Detected By</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Recommended Action</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Owner</th>
              <th style={{ padding: '12px 20px', fontWeight: 600 }}>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.incidents.map((incident, i) => (
              <tr key={incident.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.875rem' }}>
                <td style={{ padding: '16px 20px', fontWeight: 500, color: 'var(--color-primary)' }}>{incident.id}</td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{ padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, background: incident.severity === 'High' ? 'var(--color-danger-light)' : incident.severity === 'Medium' ? 'var(--color-warning-light)' : 'var(--bg-main)', color: incident.severity === 'High' ? 'var(--color-danger)' : incident.severity === 'Medium' ? 'var(--color-warning)' : 'var(--text-secondary)' }}>
                    {incident.severity}
                  </span>
                </td>
                <td style={{ padding: '16px 20px', color: 'var(--text-primary)' }}>{incident.domain}</td>
                <td style={{ padding: '16px 20px', color: 'var(--text-secondary)' }}>{incident.detectedBy}</td>
                <td style={{ padding: '16px 20px', color: incident.status === 'Open' ? 'var(--color-danger)' : 'var(--color-success)', fontWeight: 500 }}>{incident.status}</td>
                <td style={{ padding: '16px 20px', color: 'var(--text-secondary)' }}>{incident.recommendedAction}</td>
                <td style={{ padding: '16px 20px', color: 'var(--text-primary)' }}>{incident.owner}</td>
                <td style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>{incident.lastUpdated}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

    </div>
  );
}
