import React, { useState, useEffect } from 'react';
import Card from '../../../../components/ui/Card';
import Badge from '../../../../components/ui/Badge';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Activity, Check, RefreshCw, Zap, TrendingUp, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PredictionDashboard({ result, loading }) {
  const [timelineStep, setTimelineStep] = useState(0);

  const timelineStages = [
    "Scanning Email Content",
    "Checking Authentication",
    "Inspecting Domain Reputation",
    "Analyzing Spam Triggers",
    "Calculating Inbox Probability",
    "Generating AI Recommendations"
  ];

  useEffect(() => {
    if (loading) {
      setTimelineStep(0);
      const interval = setInterval(() => {
        setTimelineStep(prev => (prev < timelineStages.length - 1 ? prev + 1 : prev));
      }, 550); 
      return () => clearInterval(interval);
    }
  }, [loading]);

  if (loading) {
    return (
      <div style={{ flex: 2, padding: 'var(--space-32)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-main)' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}
        >
          <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
              <RefreshCw size={48} color="var(--color-primary)" />
            </motion.div>
          </div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-24)' }}>AI Deliverability Analysis</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
            {timelineStages.map((stage, idx) => {
              const isActive = idx === timelineStep;
              const isCompleted = idx < timelineStep;
              const isPending = idx > timelineStep;
              
              return (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: isPending ? 0.3 : 1, transition: 'opacity 0.3s' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isCompleted ? 'var(--color-success)' : isActive ? 'var(--color-primary)' : 'var(--border-divider)' }}>
                    {isCompleted ? <Check size={14} color="#fff" /> : <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fff' }} />}
                  </div>
                  <span style={{ fontWeight: isActive ? 600 : 400, color: isActive ? 'var(--color-primary)' : 'var(--text-primary)' }}>{stage}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    );
  }

  if (!result) {
    return (
      <div style={{ flex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', backgroundColor: 'var(--bg-main)' }}>
        <Activity size={64} style={{ marginBottom: 'var(--space-16)', opacity: 0.5 }} />
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 8px', color: 'var(--text-primary)' }}>No Prediction Data</h2>
        <p style={{ margin: 0 }}>Fill out the campaign details and run a test to see enterprise insights.</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ flex: 2, padding: 'var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', overflowY: 'auto', backgroundColor: 'var(--bg-main)' }}
    >
      
      {/* Phase 5: Copilot AI Summary */}
      <Card style={{ padding: 'var(--space-24)', background: 'linear-gradient(135deg, var(--bg-surface) 0%, rgba(59,130,246, 0.05) 100%)', border: '1px solid var(--border-divider)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h3 style={{ margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
              <Zap size={20} /> AI Deliverability Summary
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 'var(--space-16)' }}>
              <div>
                <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Overall Risk</span>
                <p style={{ margin: '4px 0 0', fontWeight: 600, fontSize: '1.125rem', color: result.summary.overallRisk === 'Low' ? 'var(--color-success)' : (result.summary.overallRisk === 'Moderate' ? 'var(--color-warning)' : 'var(--color-danger)') }}>{result.summary.overallRisk}</p>
              </div>
              <div>
                <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Biggest Strength</span>
                <p style={{ margin: '4px 0 0', fontWeight: 600, fontSize: '1.125rem' }}>{result.summary.biggestStrength}</p>
              </div>
              <div>
                <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Biggest Weakness</span>
                <p style={{ margin: '4px 0 0', fontWeight: 600, fontSize: '1.125rem' }}>{result.summary.biggestWeakness}</p>
              </div>
              <div>
                <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Est. Increase</span>
                <p style={{ margin: '4px 0 0', fontWeight: 600, fontSize: '1.125rem', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px' }}><TrendingUp size={16} /> {result.summary.estimatedIncrease}</p>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Ready Status</span>
              <div style={{ marginTop: '8px' }}>
                <Badge variant={result.summary.readyStatus === 'Ready to Send' ? 'success' : 'warning'} style={{ fontSize: '1rem', padding: '6px 12px' }}>{result.summary.readyStatus}</Badge>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginTop: '16px' }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, color: result.overallScore > 70 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                {result.overallScore}
              </span>
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '6px' }}>/ 100 Score</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Phase 2: Provider Intelligence */}
      <h4 style={{ margin: '0 0 4px', fontSize: '1.125rem' }}>Provider Intelligence</h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-16)' }}>
        {result.providers.map((provider, idx) => (
          <motion.div key={provider.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
            <Card style={{ padding: 'var(--space-16)', height: '100%', display: 'flex', flexDirection: 'column' }} className="hover:shadow-md transition-all">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontWeight: 600 }}>{provider.name}</span>
                <Badge variant={provider.status === 'Optimal' ? 'success' : (provider.status === 'Warning' ? 'warning' : 'danger')}>{provider.status}</Badge>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span className="text-muted">Inbox</span><span style={{ fontWeight: 600, color: 'var(--color-success)' }}>{provider.inbox}%</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span className="text-muted">Spam</span><span style={{ fontWeight: 600, color: 'var(--color-danger)' }}>{provider.spam}%</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span className="text-muted">Promo</span><span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{provider.promotions}%</span></div>
              </div>
              <div style={{ padding: '8px', backgroundColor: 'var(--bg-main)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)', minHeight: '48px', display: 'flex', alignItems: 'center' }}>
                {provider.recommendation}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-24)', flexWrap: 'wrap' }}>
        {/* Phase 3 & 4: Deliverability Breakdown & AI Explainability */}
        <div style={{ flex: '2 1 400px' }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '1.125rem' }}>Deliverability Breakdown & Reasoning</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {result.breakdown.map((item, idx) => (
              <Card key={idx} style={{ padding: 'var(--space-16)', display: 'flex', alignItems: 'center', gap: 'var(--space-20)' }}>
                <div style={{ width: '140px', flexShrink: 0 }}>
                  <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.name}</span>
                  <div style={{ fontSize: '1.125rem', fontWeight: 700, color: item.color, marginTop: '2px' }}>{item.score}/100</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border-divider)', borderRadius: '3px', marginBottom: '8px', overflow: 'hidden' }}>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                      style={{ height: '100%', backgroundColor: item.color, borderRadius: '3px' }}
                    />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>AI Reason:</span> {item.reason}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div style={{ flex: '1 1 300px' }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart2 size={18} /> Global Distribution
          </h4>
          <Card style={{ padding: 'var(--space-20)', height: 'calc(100% - 36px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ height: '250px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={result.distribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {result.distribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-divider)', borderRadius: '8px', fontSize: '0.875rem' }} />
                  <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

    </motion.div>
  );
}
