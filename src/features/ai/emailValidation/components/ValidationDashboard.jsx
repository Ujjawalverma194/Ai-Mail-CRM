import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, ShieldX, Users, Globe, Ghost, CheckCircle, ChevronDown, ChevronRight, Target, Search, Filter, ArrowRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function ValidationDashboard({ dashboardData, contactDetails }) {
  const [expandedHealth, setExpandedHealth] = useState(null);

  if (!dashboardData) return null;

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const toggleHealth = (id) => {
    setExpandedHealth(expandedHealth === id ? null : id);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pass': return 'var(--success-color)';
      case 'Warning':
      case 'Catch-All': return 'var(--warning-color)';
      case 'Fail': return 'var(--danger-color)';
      default: return 'var(--text-secondary)';
    }
  };

  if (contactDetails) {
    // CONTACT PROFILE VIEW
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '40px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'var(--background-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {contactDetails.profile.status === 'Valid' ? <ShieldCheck size={32} color="var(--success-color)" /> : contactDetails.profile.status === 'Risky' ? <ShieldAlert size={32} color="var(--warning-color)" /> : <ShieldX size={32} color="var(--danger-color)" />}
            </div>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>{contactDetails.profile.email}</h1>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: contactDetails.profile.status === 'Valid' ? 'var(--success-color)' : contactDetails.profile.status === 'Risky' ? 'var(--warning-color)' : 'var(--danger-color)' }}>{contactDetails.profile.status}</span>
                <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}><Globe size={14} /> {contactDetails.domainIntelligence.domain}</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '8px' }}>Risk Score</div>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: `4px solid ${contactDetails.profile.riskScore < 30 ? 'var(--danger-color)' : contactDetails.profile.riskScore < 70 ? 'var(--warning-color)' : 'var(--success-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {contactDetails.profile.riskScore}
            </div>
          </div>
        </div>

        {/* Health Breakdown */}
        <div style={{ background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>Email Health Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { id: 'syntax', title: 'Syntax & Formatting', data: contactDetails.healthBreakdown.syntax },
              { id: 'mxRecord', title: 'MX Records', data: contactDetails.healthBreakdown.mxRecord },
              { id: 'mailbox', title: 'Mailbox Verification', data: contactDetails.healthBreakdown.mailbox },
              { id: 'disposable', title: 'Disposable Detection', data: contactDetails.healthBreakdown.disposable },
              { id: 'roleAccount', title: 'Role Account', data: contactDetails.healthBreakdown.roleAccount }
            ].map(cat => (
              <div key={cat.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
                <div 
                  onClick={() => toggleHealth(cat.id)}
                  style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: expandedHealth === cat.id ? 'var(--background-color)' : 'transparent' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                    {expandedHealth === cat.id ? <ChevronDown size={18} color="var(--text-secondary)" /> : <ChevronRight size={18} color="var(--text-secondary)" />}
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', width: '160px' }}>{cat.title}</span>
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: getStatusColor(cat.data.status), padding: '4px 12px', borderRadius: '12px', background: cat.data.status === 'Pass' ? 'var(--success-light)' : cat.data.status === 'Warning' || cat.data.status === 'Catch-All' ? 'var(--warning-light)' : 'var(--danger-light)' }}>
                    {cat.data.status}
                  </span>
                </div>
                <AnimatePresence>
                  {expandedHealth === cat.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '16px 46px', borderTop: '1px solid var(--border-color)', background: 'var(--surface-color)' }}>
                        <div style={{ display: 'flex', gap: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                          <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>AI Insight:</span> {cat.data.insight}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Domain Intelligence & Cross-Module */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          <div style={{ background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe size={18} color="var(--primary-color)" /> Domain Intelligence
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Domain Health</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: contactDetails.domainIntelligence.health === 'Excellent' ? 'var(--success-color)' : 'var(--warning-color)' }}>{contactDetails.domainIntelligence.health}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Authentication</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>SPF / DKIM / DMARC</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Deliverability</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{contactDetails.domainIntelligence.deliverability}</span>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Target size={18} color="var(--primary-color)" /> Cross-Module Intelligence
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Lead Scoring</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{contactDetails.crossModule.leadScoring}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Bounce Analysis</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{contactDetails.crossModule.bounceAnalysis}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Compliance</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{contactDetails.crossModule.compliance}</div>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    );
  }

  // GENERAL DASHBOARD VIEW
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Validation Intelligence Dashboard</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Real-time list hygiene and contact deliverability metrics</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
        {[
          { title: 'Validation Score', value: dashboardData.kpis.validationScore + '%', icon: Target, color: 'var(--primary-color)' },
          { title: 'Valid Emails', value: dashboardData.kpis.validEmails.toLocaleString(), icon: ShieldCheck, color: 'var(--success-color)' },
          { title: 'Risky Emails', value: dashboardData.kpis.riskyEmails.toLocaleString(), icon: ShieldAlert, color: 'var(--warning-color)' },
          { title: 'Invalid Emails', value: dashboardData.kpis.invalidEmails.toLocaleString(), icon: ShieldX, color: 'var(--danger-color)' },
          { title: 'Spam Trap Risk', value: dashboardData.kpis.spamTrapRisk, icon: Ghost, color: 'var(--text-primary)' }
        ].map((kpi, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ background: 'var(--surface-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{kpi.title}</div>
              <kpi.icon size={16} color={kpi.color} />
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{kpi.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Validation Status Distribution</h3>
          <div style={{ height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dashboardData.distribution} cx="50%" cy="45%" innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                  {dashboardData.distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Validation Funnel</h3>
          <div style={{ height: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px' }}>
            {dashboardData.funnelData.map((stage, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '100px', fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'right' }}>{stage.stage}</div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(stage.value / dashboardData.funnelData[0].value) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    style={{ height: '22px', background: COLORS[0], borderRadius: '0 4px 4px 0', display: 'flex', alignItems: 'center', paddingLeft: '8px', fontSize: '0.75rem', color: 'white', fontWeight: 600, minWidth: '40px' }}
                  >
                    {stage.value.toLocaleString()}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Domain Quality Table */}
      <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} color="var(--primary-color)" /> Domain Quality Overview
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Domain</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Valid (%)</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Risky (%)</th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Invalid (%)</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.domainQuality.map((domain, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 600 }}>{domain.domain}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--success-color)', fontWeight: 600 }}>{domain.valid}%</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--warning-color)', fontWeight: 600 }}>{domain.risky}%</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--danger-color)', fontWeight: 600 }}>{domain.invalid}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
