import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle, AlertTriangle, Scale, Lock, Accessibility, Paintbrush, Activity, FileText, ChevronDown, ChevronRight, XCircle, Info } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function ComplianceDashboard({ data }) {
  const [expandedCard, setExpandedCard] = useState(null);

  if (!data) return null;

  const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B'];

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const getStatusIcon = (status) => {
    if (status === 'Pass' || status === 'Healthy' || status === 'Compliant') return <CheckCircle size={16} color="var(--success-color)" />;
    if (status === 'Fail' || status === 'Critical') return <XCircle size={16} color="var(--danger-color)" />;
    return <AlertTriangle size={16} color="var(--warning-color)" />;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '40px' }}>
      
      {/* Header & Overall Score */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Compliance Intelligence</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Enterprise policy, legal, and accessibility validation</p>
        </div>
        <div style={{ 
          background: 'var(--surface-color)', 
          padding: '12px 24px', 
          borderRadius: '12px', 
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Overall Score</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: data.overallScore > 90 ? 'var(--success-color)' : 'var(--warning-color)' }}>
              {data.overallScore}/100
            </div>
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: `4px solid ${data.overallScore > 90 ? 'var(--success-color)' : 'var(--warning-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {data.overallScore > 90 ? <ShieldAlert size={20} color="var(--success-color)" /> : <AlertTriangle size={20} color="var(--warning-color)" />}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {[
          { title: 'Legal', icon: Scale, data: data.kpis.legal, color: 'var(--primary-color)' },
          { title: 'Accessibility', icon: Accessibility, data: data.kpis.accessibility, color: 'var(--warning-color)' },
          { title: 'Authentication', icon: Lock, data: data.kpis.authentication, color: 'var(--success-color)' },
          { title: 'Brand Consistency', icon: Paintbrush, data: data.kpis.brand, color: '#8B5CF6' }
        ].map((kpi, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ background: 'var(--surface-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                <kpi.icon size={16} />
                {kpi.title}
              </div>
              {getStatusIcon(kpi.data.status)}
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{kpi.data.score}%</div>
          </motion.div>
        ))}
      </div>

      {/* Policy Timeline */}
      <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={18} style={{ color: 'var(--primary-color)' }} />
          Validation Timeline
        </h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '14px', left: '20px', right: '20px', height: '2px', background: 'var(--border-color)', zIndex: 0 }} />
          {data.timeline.map((step, i) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 1, width: '120px' }}
            >
              <div style={{ 
                width: '30px', height: '30px', borderRadius: '50%', 
                background: step.status === 'completed' ? 'var(--success-color)' : step.status === 'warning' ? 'var(--warning-color)' : 'var(--surface-color)',
                border: `2px solid ${step.status === 'completed' || step.status === 'warning' ? 'transparent' : 'var(--border-color)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
              }}>
                {step.status === 'completed' ? <CheckCircle size={16} /> : step.status === 'warning' ? <AlertTriangle size={16} /> : <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--border-color)' }} />}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>{step.step}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{step.time}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Historical Compliance Trend</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
                <Tooltip 
                  contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Legend />
                <Area type="monotone" dataKey="score" name="Actual Score" stroke="var(--primary-color)" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                <Line type="monotone" dataKey="avg" name="Industry Avg" stroke="var(--text-secondary)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Issue Distribution</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Compliance Categories / Expandable Cards */}
      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Legal & Regulatory Policies</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {data.categories.map((cat) => (
            <div key={cat.id} style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
              <div 
                onClick={() => toggleCard(cat.id)}
                style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: expandedCard === cat.id ? 'var(--background-color)' : 'transparent' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  {expandedCard === cat.id ? <ChevronDown size={20} color="var(--text-secondary)" /> : <ChevronRight size={20} color="var(--text-secondary)" />}
                  <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{cat.title}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Score: {cat.score}%</span>
                  {getStatusIcon(cat.status)}
                </div>
              </div>
              <AnimatePresence>
                {expandedCard === cat.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)', background: 'var(--surface-color)' }}>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>
                        {cat.explanation}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Accessibility & Auth Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Accessibility */}
        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Accessibility size={18} style={{ color: 'var(--text-secondary)' }} />
            Accessibility Analysis
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.accessibility.map(a11y => (
              <div key={a11y.id} style={{ padding: '12px', borderRadius: '8px', background: 'var(--background-color)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{a11y.name}</span>
                  {getStatusIcon(a11y.status)}
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{a11y.explanation}</p>
                {a11y.suggestion && (
                  <div style={{ marginTop: '4px', fontSize: '0.75rem', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                    <Info size={14} /> {a11y.suggestion}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Authentication */}
        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={18} style={{ color: 'var(--text-secondary)' }} />
            Authentication Review
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.authentication.map(auth => (
              <div key={auth.id} style={{ padding: '12px', borderRadius: '8px', background: 'var(--background-color)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{auth.name}</span>
                  {getStatusIcon(auth.status)}
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{auth.explanation}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Issue Center Table */}
      <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={20} style={{ color: 'var(--primary-color)' }} />
          Issue Center
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Issue</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Severity</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Category</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Assigned</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.issues.map(issue => (
                <tr key={issue.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.background = 'var(--background-color)'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 500 }}>{issue.title}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ 
                      fontSize: '0.75rem', padding: '4px 8px', borderRadius: '12px', fontWeight: 600,
                      background: issue.severity === 'High' ? 'var(--danger-light)' : issue.severity === 'Medium' ? 'var(--warning-light)' : 'var(--success-light)',
                      color: issue.severity === 'High' ? 'var(--danger-color)' : issue.severity === 'Medium' ? 'var(--warning-color)' : 'var(--success-color)'
                    }}>
                      {issue.severity}
                    </span>
                  </td>
                  <td style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{issue.category}</td>
                  <td style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{issue.assigned}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ 
                      fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px',
                      background: issue.resolved ? 'var(--success-light)' : 'var(--surface-color)',
                      color: issue.resolved ? 'var(--success-color)' : 'var(--text-secondary)',
                      border: `1px solid ${issue.resolved ? 'transparent' : 'var(--border-color)'}`
                    }}>
                      {issue.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
