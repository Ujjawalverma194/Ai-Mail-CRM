import React, { useState } from 'react';
import Card from '../../../../components/ui/Card';
import { Mail, AlertOctagon, RotateCcw, AlertTriangle, ChevronDown, ChevronUp, Server, Activity, ArrowRightCircle, ShieldAlert, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';

export default function BounceDashboard({ data }) {
  const [expandedRow, setExpandedRow] = useState(null);

  if (!data) return null;

  const { overview, charts, providers, recovery, bounces } = data;
  const PIE_COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#64748b'];

  return (
    <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', backgroundColor: 'var(--bg-main)', overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}>
      
      {/* KPI Grid */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Card style={{ flex: '1 1 120px', padding: '16px', minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Sent</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{(overview.totalEmails / 1000).toFixed(1)}k</div>
        </Card>
        <Card style={{ flex: '1 1 120px', padding: '16px', minWidth: 0, borderLeft: '3px solid var(--color-success)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Delivered</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-success)' }}>{(overview.delivered / 1000).toFixed(1)}k</div>
        </Card>
        <Card style={{ flex: '1 1 120px', padding: '16px', minWidth: 0, borderLeft: '3px solid var(--color-danger)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Bounced</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-danger)' }}>{overview.bounced}</div>
        </Card>
        <Card style={{ flex: '1 1 120px', padding: '16px', minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Hard / Soft %</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{overview.hardBounceRate}% <span style={{fontSize:'1rem', color:'var(--text-muted)'}}>/ {overview.softBounceRate}%</span></div>
        </Card>
        <Card style={{ flex: '1 1 120px', padding: '16px', minWidth: 0, backgroundColor: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.2)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Recovery Rate</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>{overview.recoveryRate}</div>
        </Card>
      </div>

      {/* Visual Analytics */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Daily Trend */}
        <div style={{ flex: '2 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Daily Bounce Trend</h3>
          <Card style={{ padding: '20px', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.trend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '8px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="hard" name="Hard Bounce" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="soft" name="Soft Bounce" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="spam" name="Spam Block" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Category Distribution */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Category Distribution</h3>
          <Card style={{ padding: '20px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={charts.distribution} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {charts.distribution.map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '8px' }} />
                <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

      </div>

      {/* Provider Health & Recovery */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Provider Breakdown */}
        <div style={{ flex: '2 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
           <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Provider Breakdown</h3>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
              {providers.map((p, idx) => (
                <Card key={idx} style={{ padding: '16px', borderLeft: `3px solid ${p.status === 'Healthy' ? 'var(--color-success)' : 'var(--color-warning)'}` }}>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{p.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Bounce Rate:</span>
                    <span style={{ fontWeight: 700, color: p.status === 'Healthy' ? 'var(--text-primary)' : 'var(--color-danger)' }}>{p.bounceRate}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Inbox Rate:</span>
                    <span style={{ fontWeight: 700, color: 'var(--color-success)' }}>{p.inboxRate}</span>
                  </div>
                </Card>
              ))}
           </div>
        </div>

        {/* Recovery Center */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
           <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Recovery Queue</h3>
           <Card style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><RotateCcw size={14}/> Recoverable</span>
               <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{recovery.recoverable}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><Activity size={14}/> In Retry Queue</span>
               <span style={{ fontWeight: 700, color: 'var(--color-warning)' }}>{recovery.inQueue}</span>
             </div>
             <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-divider)' }} />
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><AlertOctagon size={14}/> Permanent Fail</span>
               <span style={{ fontWeight: 700, color: 'var(--color-danger)' }}>{recovery.permanent}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><ShieldAlert size={14}/> Suppressed</span>
               <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{recovery.suppressed}</span>
             </div>
           </Card>
        </div>

      </div>

      {/* Bounce Table */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Bounce Log Analysis</h3>
        <Card style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-divider)' }}>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600 }}>Recipient</th>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600 }}>Campaign</th>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600 }}>Type</th>
                  <th style={{ padding: '12px 16px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600 }}>Status</th>
                  <th style={{ padding: '12px 16px', width: '40px' }}></th>
                </tr>
              </thead>
              <tbody>
                {bounces.map((bounce) => (
                  <React.Fragment key={bounce.id}>
                    <tr 
                      onClick={() => setExpandedRow(expandedRow === bounce.id ? null : bounce.id)}
                      style={{ borderBottom: '1px solid var(--border-divider)', cursor: 'pointer', backgroundColor: expandedRow === bounce.id ? 'var(--bg-surface)' : 'transparent' }}
                      className="hover:bg-surface"
                    >
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{bounce.recipient}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bounce.provider} • {bounce.timestamp}</div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{bounce.campaign}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '2px 8px', borderRadius: '12px', backgroundColor: bounce.type === 'Hard Bounce' || bounce.type === 'Invalid Address' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)', color: bounce.type === 'Hard Bounce' || bounce.type === 'Invalid Address' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
                          {bounce.type}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                         <span style={{ fontSize: '0.75rem', fontWeight: 600, color: bounce.status === 'Retrying' ? 'var(--color-primary)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                           {bounce.status === 'Retrying' ? <RotateCcw size={12}/> : <XCircle size={12}/>} {bounce.status}
                         </span>
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--text-muted)' }}>
                        {expandedRow === bounce.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </td>
                    </tr>
                    <AnimatePresence>
                      {expandedRow === bounce.id && (
                        <tr>
                          <td colSpan={5} style={{ padding: 0 }}>
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }} 
                              animate={{ height: 'auto', opacity: 1 }} 
                              exit={{ height: 0, opacity: 0 }}
                              style={{ overflow: 'hidden', backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-divider)' }}
                            >
                              <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                  <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 600 }}>Failure Reason</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 500 }}>{bounce.reason}</div>
                                  </div>
                                  <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 600 }}>AI Suggested Fix</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--color-primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}><ArrowRightCircle size={14}/> {bounce.suggestion}</div>
                                  </div>
                                </div>
                                <div style={{ backgroundColor: 'var(--bg-surface)', padding: '12px', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
                                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}><Server size={14}/> Raw SMTP Response</div>
                                  <code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>{bounce.smtp}</code>
                                </div>
                              </div>
                            </motion.div>
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

    </div>
  );
}
