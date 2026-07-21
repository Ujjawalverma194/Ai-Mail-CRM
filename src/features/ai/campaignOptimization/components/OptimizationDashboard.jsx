import React from 'react';
import Card from '../../../../components/ui/Card';
import { Target, Activity, CheckCircle, AlertTriangle, AlertCircle, TrendingUp, Mail, MousePointer, ShieldAlert, BarChart2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Cell } from 'recharts';

export default function OptimizationDashboard({ analysis }) {
  
  if (!analysis) {
    return (
      <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-main)' }}>
        <Card style={{ padding: '48px', textAlign: 'center', maxWidth: '400px' }}>
          <Target size={48} color="var(--color-primary)" style={{ opacity: 0.5, marginBottom: '16px' }} />
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>Campaign Optimization</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Select a campaign from the left panel to run a full AI optimization analysis.</p>
        </Card>
      </div>
    );
  }

  const { overallScore, health, completion, kpis, breakdown, charts } = analysis;

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', overflowY: 'auto', overflowX: 'hidden', minWidth: 0, backgroundColor: 'var(--bg-main)' }}>
      
      {/* Top Banner / Core Score */}
      <Card style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, var(--bg-surface) 0%, rgba(59, 130, 246, 0.05) 100%)', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            Optimization Score
            <span style={{ fontSize: '0.875rem', fontWeight: 600, padding: '4px 12px', borderRadius: '16px', backgroundColor: overallScore > 80 ? 'rgba(34,197,94,0.1)' : (overallScore > 60 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)'), color: overallScore > 80 ? 'var(--color-success)' : (overallScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
              {health}
            </span>
          </h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Based on predictive AI analysis across 45 data points.</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right' }}>
             <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, color: overallScore > 80 ? 'var(--color-success)' : (overallScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
               {overallScore}
             </div>
             <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>out of 100</div>
          </div>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--border-divider)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.svg width="80" height="80" viewBox="0 0 100 100" style={{ position: 'absolute', top: -4, left: -4, transform: 'rotate(-90deg)' }}>
              <motion.circle 
                cx="50" cy="50" r="46" fill="transparent" 
                stroke={overallScore > 80 ? 'var(--color-success)' : (overallScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)')} 
                strokeWidth="8" 
                strokeDasharray="289" 
                initial={{ strokeDashoffset: 289 }}
                animate={{ strokeDashoffset: 289 - (289 * overallScore) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </motion.svg>
            <Zap size={24} color={overallScore > 80 ? 'var(--color-success)' : (overallScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)')} />
          </div>
        </div>
      </Card>

      {/* Predictive KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px' }}>
        <Card style={{ padding: '16px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={14}/> Pred. Open</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{kpis.openRate}%</div>
        </Card>
        <Card style={{ padding: '16px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><MousePointer size={14}/> Pred. CTR</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{kpis.ctr}%</div>
        </Card>
        <Card style={{ padding: '16px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><Target size={14}/> Pred. Conv.</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{kpis.conversion}%</div>
        </Card>
        <Card style={{ padding: '16px' }}>
           <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><Activity size={14}/> Bounce Risk</div>
           <div style={{ fontSize: '1.125rem', fontWeight: 600, color: kpis.bounceRisk === 'Low' ? 'var(--color-success)' : 'var(--color-danger)', marginTop: '4px' }}>{kpis.bounceRisk}</div>
        </Card>
        <Card style={{ padding: '16px' }}>
           <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><ShieldAlert size={14}/> Spam Risk</div>
           <div style={{ fontSize: '1.125rem', fontWeight: 600, color: kpis.spamRisk === 'Low' ? 'var(--color-success)' : 'var(--color-danger)', marginTop: '4px' }}>{kpis.spamRisk}</div>
        </Card>
      </div>

      {/* Optimization Breakdown & Radar Chart */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Breakdown List */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '1.125rem' }}>Optimization Breakdown</h3>
          <AnimatePresence>
            {breakdown.map((item, idx) => (
              <motion.div key={idx} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}>
                <Card style={{ padding: '16px', borderLeft: `4px solid ${item.status === 'Optimized' ? 'var(--color-success)' : 'var(--color-warning)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{item.category}</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: item.status === 'Optimized' ? 'var(--color-success)' : 'var(--color-warning)' }}>
                      {item.score} / 100
                    </div>
                  </div>
                  <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--border-divider)', borderRadius: '2px', marginBottom: '12px' }}>
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${item.score}%` }} transition={{ duration: 1 }}
                      style={{ height: '100%', backgroundColor: item.status === 'Optimized' ? 'var(--color-success)' : 'var(--color-warning)', borderRadius: '2px' }}
                    />
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {item.status === 'Optimized' ? <CheckCircle size={14} color="var(--color-success)" /> : <AlertTriangle size={14} color="var(--color-warning)" />}
                    {item.status === 'Optimized' ? 'Looking good!' : item.recommendation}
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Radar & Funnel */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          
          <Card style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={16} /> Optimization Radar
            </h3>
            <div style={{ flex: 1, minHeight: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={charts.radar}>
                  <PolarGrid stroke="var(--border-divider)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="A" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.4} />
                  <RechartsTooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card style={{ padding: '16px' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart2 size={16} /> Predicted Funnel
            </h3>
            <div style={{ height: '140px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.funnel} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-divider)" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} width={70} axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                    {charts.funnel.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
}
