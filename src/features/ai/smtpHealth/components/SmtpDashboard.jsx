import React from 'react';
import Card from '../../../../components/ui/Card';
import { Activity, ShieldCheck, Zap, Server, Globe, AlertTriangle, AlertOctagon, CheckCircle, Clock, Database, Key, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function SmtpDashboard({ data }) {
  if (!data) return null;

  const { overview, charts, providers, queues, auth, regions, alerts } = data;

  return (
    <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', backgroundColor: 'var(--bg-main)', overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}>
      
      {/* Alert Center */}
      {alerts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {alerts.map((alert, idx) => (
             <motion.div key={idx} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '16px', backgroundColor: alert.severity === 'High' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', border: `1px solid ${alert.severity === 'High' ? 'var(--color-danger)' : 'var(--color-warning)'}`, borderRadius: '8px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
               {alert.severity === 'High' ? <AlertOctagon color="var(--color-danger)" /> : <AlertTriangle color="var(--color-warning)" />}
               <div>
                 <div style={{ fontWeight: 700, color: alert.severity === 'High' ? 'var(--color-danger)' : 'var(--color-warning)', fontSize: '0.9375rem', marginBottom: '4px' }}>{alert.title}</div>
                 <div style={{ fontSize: '0.8125rem', color: 'var(--text-primary)' }}>{alert.message}</div>
               </div>
             </motion.div>
          ))}
        </div>
      )}

      {/* KPI Grid */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Card style={{ flex: '1 1 140px', padding: '16px', minWidth: 0, borderTop: `4px solid ${overview.healthScore > 80 ? 'var(--color-success)' : 'var(--color-danger)'}` }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SMTP Health</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>{overview.healthScore}%</div>
        </Card>
        <Card style={{ flex: '1 1 140px', padding: '16px', minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Queue Size</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: overview.queueSize > 5000 ? 'var(--color-danger)' : 'var(--text-primary)' }}>{overview.queueSize.toLocaleString()}</div>
        </Card>
        <Card style={{ flex: '1 1 140px', padding: '16px', minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Emails / Min</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>{overview.emailsPerMinute.toLocaleString()}</div>
        </Card>
        <Card style={{ flex: '1 1 140px', padding: '16px', minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Avg Latency</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: parseInt(overview.avgLatency) > 500 ? 'var(--color-warning)' : 'var(--text-primary)' }}>{overview.avgLatency}</div>
        </Card>
        <Card style={{ flex: '1 1 140px', padding: '16px', minWidth: 0 }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Delivery Success</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-success)' }}>{overview.deliverySuccess}</div>
        </Card>
      </div>

      {/* Visual Analytics */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Throughput */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={18}/> SMTP Throughput</h3>
          <Card style={{ padding: '20px', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.throughput} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorQueued" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-warning)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-warning)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '8px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="sent" name="Sent (Messages)" stroke="var(--color-success)" fillOpacity={1} fill="url(#colorSent)" />
                <Area type="monotone" dataKey="queued" name="Queued (Messages)" stroke="var(--color-warning)" fillOpacity={1} fill="url(#colorQueued)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Latency */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={18}/> Server Latency</h3>
          <Card style={{ padding: '20px', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.latency} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '8px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="ms" name="Latency (ms)" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-primary)' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>

      {/* Middle Section: Providers & Queue */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Providers */}
        <div style={{ flex: '2 1 400px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Server size={18}/> Provider Health</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {providers.map((p, idx) => (
              <Card key={idx} style={{ padding: '16px', borderLeft: `3px solid ${p.health > 80 ? 'var(--color-success)' : 'var(--color-danger)'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>{p.name}</div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: p.health > 80 ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: p.health > 80 ? 'var(--color-success)' : 'var(--color-danger)' }}>{p.status}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8125rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color:'var(--text-muted)'}}>Queue:</span> <span style={{fontWeight:500}}>{p.queue}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color:'var(--text-muted)'}}>Latency:</span> <span style={{fontWeight:500}}>{p.latency}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color:'var(--text-muted)'}}>Success:</span> <span style={{fontWeight:500}}>{p.success}</span></div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Queue Monitor */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Database size={18}/> Queue Monitor</h3>
          <Card style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
             
             <div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
                 <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Pending Queue</span>
                 <span style={{ fontWeight: 700, color: queues.pending > 5000 ? 'var(--color-danger)' : 'var(--text-primary)' }}>{queues.pending.toLocaleString()}</span>
               </div>
               <div style={{ height: '6px', backgroundColor: 'var(--bg-surface)', borderRadius: '3px', overflow: 'hidden' }}>
                 <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, (queues.pending / 15000) * 100)}%` }} style={{ height: '100%', backgroundColor: queues.pending > 5000 ? 'var(--color-danger)' : 'var(--color-primary)' }} />
               </div>
             </div>

             <div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
                 <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Processing (Sending)</span>
                 <span style={{ fontWeight: 700, color: 'var(--color-success)' }}>{queues.processing.toLocaleString()}</span>
               </div>
               <div style={{ height: '6px', backgroundColor: 'var(--bg-surface)', borderRadius: '3px', overflow: 'hidden' }}>
                 <motion.div initial={{ width: 0 }} animate={{ width: `${(queues.processing / 1000) * 100}%` }} style={{ height: '100%', backgroundColor: 'var(--color-success)' }} />
               </div>
             </div>

             <div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
                 <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Retry Queue</span>
                 <span style={{ fontWeight: 700, color: 'var(--color-warning)' }}>{queues.retry.toLocaleString()}</span>
               </div>
               <div style={{ height: '6px', backgroundColor: 'var(--bg-surface)', borderRadius: '3px', overflow: 'hidden' }}>
                 <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, (queues.retry / 2000) * 100)}%` }} style={{ height: '100%', backgroundColor: 'var(--color-warning)' }} />
               </div>
             </div>

          </Card>
        </div>

      </div>

      {/* Bottom Section: Auth & Regions */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Authentication Center */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={18}/> Authentication Status</h3>
          <Card style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             {Object.entries(auth).map(([key, val]) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid var(--border-divider)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {val.health > 80 ? <CheckCircle size={16} color="var(--color-success)"/> : <AlertTriangle size={16} color="var(--color-danger)"/>}
                    <span style={{ fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--text-primary)' }}>{key}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: val.health > 80 ? 'var(--color-success)' : 'var(--color-danger)' }}>{val.status}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{val.lastChecked}</span>
                  </div>
                </div>
             ))}
          </Card>
        </div>

        {/* Regional Monitoring */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Globe size={18}/> Regional Performance</h3>
          <Card style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             {regions.map((region, idx) => (
                <div key={idx} style={{ padding: '12px', borderRadius: '6px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                     <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{region.name}</span>
                     <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: region.status === 'Healthy' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: region.status === 'Healthy' ? 'var(--color-success)' : 'var(--color-warning)' }}>{region.status}</span>
                   </div>
                   <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem' }}>
                     <div><span style={{color:'var(--text-muted)'}}>Latency: </span><span style={{fontWeight:500, color: 'var(--text-primary)'}}>{region.latency}</span></div>
                     <div><span style={{color:'var(--text-muted)'}}>Traffic: </span><span style={{fontWeight:500, color: 'var(--text-primary)'}}>{region.traffic}</span></div>
                   </div>
                </div>
             ))}
          </Card>
        </div>

      </div>

      {/* System Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={18}/> Delivery Pipeline</h3>
        <Card style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
             <div style={{ position: 'absolute', top: '20px', left: '0', right: '0', height: '2px', backgroundColor: 'var(--border-divider)', zIndex: 1 }} />
             <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5 }} style={{ position: 'absolute', top: '20px', left: '0', height: '2px', backgroundColor: 'var(--color-primary)', zIndex: 2 }} />
             
             {['Queue Created', 'SMTP Connected', 'Auth Verified', 'Traffic Balanced', 'Message Sent'].map((step, idx) => (
               <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 3, backgroundColor: 'var(--bg-main)', padding: '0 8px' }}>
                 <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', border: '3px solid var(--bg-main)' }}>
                   <Check size={18} />
                 </div>
                 <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{step}</span>
               </div>
             ))}
          </div>
        </Card>
      </div>

    </div>
  );
}
