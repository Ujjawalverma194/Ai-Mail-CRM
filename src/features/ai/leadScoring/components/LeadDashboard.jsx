import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Flame, DollarSign, TrendingUp, Users, ArrowRight, CheckCircle, ChevronDown, ChevronRight, Activity, Mail, Search, Award } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function LeadDashboard({ dashboardData, leadDetails }) {
  const [expandedScore, setExpandedScore] = useState(null);

  if (!dashboardData) return null;

  const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444'];

  const toggleScore = (id) => {
    setExpandedScore(expandedScore === id ? null : id);
  };

  if (leadDetails) {
    // LEAD PROFILE VIEW
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '40px' }}>
        
        {/* Profile Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <img src={leadDetails.profile.avatar} alt={leadDetails.profile.name} style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--border-color)' }} />
            <div>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>{leadDetails.profile.name}</h1>
              <div style={{ display: 'flex', gap: '16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Users size={14} /> {leadDetails.profile.role} at {leadDetails.profile.company}</span>
                <span>•</span>
                <span>{leadDetails.profile.industry}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <span style={{ fontSize: '0.75rem', background: 'var(--primary-light)', color: 'var(--primary-color)', padding: '4px 10px', borderRadius: '12px', fontWeight: 600 }}>{leadDetails.profile.stage}</span>
                <span style={{ fontSize: '0.75rem', background: 'var(--background-color)', color: 'var(--text-secondary)', padding: '4px 10px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>{leadDetails.profile.source}</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '8px' }}>AI Lead Score</div>
            <div style={{ width: '70px', height: '70px', borderRadius: '50%', border: `4px solid ${leadDetails.scores.total > 80 ? 'var(--danger-color)' : 'var(--warning-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {leadDetails.scores.total}
            </div>
          </div>
        </div>

        {/* Engagement Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: 'Website Visits', value: leadDetails.stats.webVisits, icon: Search },
            { label: 'Email Opens', value: leadDetails.stats.emailOpens, icon: Mail },
            { label: 'Email Clicks', value: leadDetails.stats.emailClicks, icon: Activity },
            { label: 'Meetings', value: leadDetails.stats.meetings, icon: Users }
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ background: 'var(--surface-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{stat.label}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stat.value}</div>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--background-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stat.icon size={20} color="var(--primary-color)" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Score Breakdown */}
        <div style={{ background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>AI Score Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { id: 'engagement', title: 'Engagement Score', data: leadDetails.scores.engagement },
              { id: 'behavior', title: 'Behavioral Score', data: leadDetails.scores.behavior },
              { id: 'companyFit', title: 'Company Fit', data: leadDetails.scores.companyFit },
              { id: 'intent', title: 'Purchase Intent', data: leadDetails.scores.intent }
            ].map(cat => (
              <div key={cat.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
                <div 
                  onClick={() => toggleScore(cat.id)}
                  style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: expandedScore === cat.id ? 'var(--background-color)' : 'transparent' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                    {expandedScore === cat.id ? <ChevronDown size={20} color="var(--text-secondary)" /> : <ChevronRight size={20} color="var(--text-secondary)" />}
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', width: '150px' }}>{cat.title}</span>
                    <div style={{ flex: 1, height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden', maxWidth: '300px' }}>
                      <div style={{ height: '100%', width: `${cat.data.score}%`, background: cat.data.score > 90 ? 'var(--success-color)' : 'var(--primary-color)' }} />
                    </div>
                  </div>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{cat.data.score}/100</span>
                </div>
                <AnimatePresence>
                  {expandedScore === cat.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '16px 48px', borderTop: '1px solid var(--border-color)', background: 'var(--surface-color)' }}>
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

        {/* Intent Signals & Cross-Module */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{ background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Flame size={18} color="var(--danger-color)" /> Intent Signals
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {leadDetails.intentSignals.map(sig => (
                <div key={sig.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--background-color)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{sig.signal}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{sig.time}</div>
                  </div>
                  <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px', background: sig.strength === 'High' ? 'var(--danger-light)' : 'var(--warning-light)', color: sig.strength === 'High' ? 'var(--danger-color)' : 'var(--warning-color)', fontWeight: 600 }}>
                    {sig.strength} Intent
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Target size={18} color="var(--primary-color)" /> Cross-Module Intelligence
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '4px' }}>Contact Segmentation</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{leadDetails.crossModule.segmentation}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '4px' }}>Personalization</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{leadDetails.crossModule.personalization}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '4px' }}>Deliverability & Compliance</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={14} color="var(--success-color)" /> {leadDetails.crossModule.inbox}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <CheckCircle size={14} color="var(--success-color)" /> {leadDetails.crossModule.compliance}
                </div>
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
      
      {/* Dashboard Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Lead Intelligence Dashboard</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Predictive scoring and pipeline analytics</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
        {[
          { title: 'Avg Score', value: dashboardData.kpis.avgScore, icon: Target, color: 'var(--primary-color)' },
          { title: 'Hot Leads', value: dashboardData.kpis.hotLeads, icon: Flame, color: 'var(--danger-color)' },
          { title: 'Sales Ready', value: dashboardData.kpis.salesReady, icon: CheckCircle, color: 'var(--success-color)' },
          { title: 'Conv. Prob.', value: dashboardData.kpis.convProb + '%', icon: TrendingUp, color: '#8B5CF6' },
          { title: 'Pipeline', value: dashboardData.kpis.revenuePotential, icon: DollarSign, color: 'var(--warning-color)' }
        ].map((kpi, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ background: 'var(--surface-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{kpi.title}</div>
              <kpi.icon size={16} color={kpi.color} />
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{kpi.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Lead Score Distribution</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardData.scoreDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="range" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} cursor={{ fill: 'var(--background-color)' }} />
                <Bar dataKey="count" fill="var(--primary-color)" radius={[4, 4, 0, 0]}>
                  {dashboardData.scoreDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? 'var(--danger-color)' : index === 3 ? 'var(--warning-color)' : 'var(--primary-color)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Industry Breakdown</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dashboardData.industryBreakdown} cx="50%" cy="45%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {dashboardData.industryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '16px' }}>
        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px' }}>Sales Funnel</h3>
          <div style={{ height: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
            {dashboardData.funnelData.map((stage, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '100px', fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'right' }}>{stage.stage}</div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(stage.value / dashboardData.funnelData[0].value) * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    style={{ height: '24px', background: COLORS[i % COLORS.length], borderRadius: '0 4px 4px 0', display: 'flex', alignItems: 'center', paddingLeft: '8px', fontSize: '0.75rem', color: 'white', fontWeight: 600, minWidth: '40px' }}
                  >
                    {stage.value}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--surface-color)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} color="var(--primary-color)" /> Hot Leads Leaderboard
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Company</th>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Lead Contact</th>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>AI Score</th>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Potential</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.leaderboard.map(lead => (
                  <tr key={lead.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.background = 'var(--background-color)'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 600 }}>{lead.name}</td>
                    <td style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{lead.lead}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '12px', fontWeight: 700, background: 'var(--danger-light)', color: 'var(--danger-color)' }}>
                        {lead.score}
                      </span>
                    </td>
                    <td style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--success-color)', fontWeight: 600 }}>{lead.potential}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}
