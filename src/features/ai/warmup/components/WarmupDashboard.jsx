import React from 'react';
import Card from '../../../../components/ui/Card';
import { ShieldCheck, Activity, Inbox, Send, ChevronRight, Server, CheckCircle, AlertTriangle, XCircle, Mail, Globe, Clock, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function WarmupDashboard({ data }) {
  if (!data) {
    return (
      <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-main)', overflowX: 'hidden', minWidth: 0 }}>
        <Card style={{ padding: '48px', textAlign: 'center', maxWidth: '400px' }}>
          <Activity size={48} color="var(--color-primary)" style={{ opacity: 0.5, marginBottom: '16px' }} />
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: 'var(--text-primary)' }}>Deliverability Dashboard</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Select a mailbox from the left panel to view reputation analytics and warm-up progress.</p>
        </Card>
      </div>
    );
  }

  const { overview, providers, charts, diagnostics } = data;

  const stages = [
    { label: 'Connected', value: 0 },
    { label: 'Auth Verified', value: 1 },
    { label: 'Initial Warm-up', value: 2 },
    { label: 'Reputation Build', value: 3 },
    { label: 'Steady State', value: 4 },
    { label: 'Fully Warm', value: 5 }
  ];

  return (
    <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', backgroundColor: 'var(--bg-main)', overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}>
      
      {/* Warm-up Timeline */}
      <div>
        <h2 style={{ margin: '0 0 16px', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>Warm-up Timeline</h2>
        <Card style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '24px', left: '0', right: '0', height: '4px', backgroundColor: 'var(--border-divider)', zIndex: 1 }} />
            <motion.div 
              initial={{ width: 0 }} 
              animate={{ width: `${(overview.warmupStage / 5) * 100}%` }} 
              transition={{ duration: 1 }}
              style={{ position: 'absolute', top: '24px', left: '0', height: '4px', backgroundColor: 'var(--color-primary)', zIndex: 2 }} 
            />
            {stages.map((stage, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 3, width: '100px', textAlign: 'center' }}>
                <div style={{ 
                  width: '52px', height: '52px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  backgroundColor: overview.warmupStage >= stage.value ? 'var(--color-primary)' : 'var(--bg-surface)', 
                  border: `2px solid ${overview.warmupStage >= stage.value ? 'var(--color-primary)' : 'var(--border-divider)'}`,
                  color: overview.warmupStage >= stage.value ? '#fff' : 'var(--text-muted)',
                  boxShadow: overview.warmupStage === stage.value ? '0 0 0 4px rgba(59, 130, 246, 0.2)' : 'none',
                  transition: 'all 0.3s ease'
                }}>
                  {overview.warmupStage > stage.value ? <CheckCircle size={24} /> : <Activity size={24} />}
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: overview.warmupStage >= stage.value ? 700 : 500, color: overview.warmupStage >= stage.value ? 'var(--text-primary)' : 'var(--text-muted)' }}>{stage.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* KPI Grid */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Card style={{ flex: '1 1 150px', padding: '20px', minWidth: 0 }}>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><ShieldCheck size={16}/> Health Score</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)') }}>{overview.healthScore}</div>
        </Card>
        <Card style={{ flex: '1 1 150px', padding: '20px', minWidth: 0 }}>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Inbox size={16}/> Inbox Rate</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>{overview.inboxRate}%</div>
        </Card>
        <Card style={{ flex: '1 1 150px', padding: '20px', minWidth: 0 }}>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Send size={16}/> Daily Volume</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>{overview.currentVolume} <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>/ {overview.dailyLimit}</span></div>
        </Card>
        <Card style={{ flex: '1 1 150px', padding: '20px', minWidth: 0 }}>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Activity size={16}/> Reply Rate</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>{overview.replyRate}%</div>
        </Card>
      </div>

      {/* Visual Analytics */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Inbox vs Spam Trend</h3>
          <Card style={{ padding: '20px', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.trend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="inbox" name="Inbox Placement" stroke="var(--color-success)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-success)' }} />
                <Line type="monotone" dataKey="spam" name="Spam Placement" stroke="var(--color-danger)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-danger)' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
        
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Daily Sending Volume</h3>
          <Card style={{ padding: '20px', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.volume} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip cursor={{ fill: 'var(--bg-main)' }} contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '8px' }} />
                <Bar dataKey="sent" name="Emails Sent" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>

      {/* Auth & Providers */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Provider Health */}
        <div style={{ flex: '2 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Provider Health</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {providers.map((p, idx) => (
              <Card key={idx} style={{ padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>{p.name}</span>
                  {p.status === 'Excellent' ? <CheckCircle size={16} color="var(--color-success)"/> : (p.status === 'Good' ? <CheckCircle size={16} color="var(--color-primary)"/> : <AlertTriangle size={16} color="var(--color-warning)"/>)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Inbox</div>
                    <div style={{ height: '6px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${p.inbox}%`, backgroundColor: 'var(--color-success)' }} />
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Spam</div>
                    <div style={{ height: '6px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${p.spam}%`, backgroundColor: 'var(--color-danger)' }} />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Diagnostics */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Authentication Diagnostics</h3>
          <Card style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.entries(diagnostics).map(([key, val]) => (
              <div key={key} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border-divider)' }}>
                <div style={{ marginTop: '2px' }}>
                  {val.status === 'Pass' || val.status === 'Clear' ? <CheckCircle size={16} color="var(--color-success)" /> : (val.status === 'Warning' ? <AlertTriangle size={16} color="var(--color-warning)" /> : <XCircle size={16} color="var(--color-danger)" />)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--text-primary)' }}>{key}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '2px 8px', borderRadius: '12px', backgroundColor: val.status === 'Pass' || val.status === 'Clear' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)', color: val.status === 'Pass' || val.status === 'Clear' ? 'var(--color-success)' : 'var(--color-danger)' }}>{val.status}</span>
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{val.text}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>

      </div>

    </div>
  );
}
