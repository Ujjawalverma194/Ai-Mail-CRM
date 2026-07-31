import React from 'react';
import { Layers, Briefcase, Activity, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExecutiveNavigatorPanel({ data }) {
  if (!data) return null;

  const getStatusIcon = (status, risk) => {
    if (risk === 'High') return <AlertTriangle size={14} color="var(--color-danger)" />;
    if (status === 'Warning') return <AlertTriangle size={14} color="var(--color-warning)" />;
    if (status === 'Active' || status === 'Healthy') return <ShieldCheck size={14} color="var(--color-success)" />;
    return <Activity size={14} color="var(--text-secondary)" />;
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp size={12} color="var(--color-success)" />;
    if (trend === 'down') return <TrendingUp size={12} color="var(--color-danger)" style={{ transform: 'scaleY(-1)' }} />;
    return <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>—</span>;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>Executive Navigator</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Enterprise-wide intelligence</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Navigation Categories */}
        <div>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
            Portfolios
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', border: 'none', borderRadius: '6px', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
              <Layers size={16} /> Global Business Units
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'transparent', color: 'var(--text-secondary)', border: 'none', borderRadius: '6px', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', textAlign: 'left' }} onMouseOver={e => e.currentTarget.style.background='var(--bg-main)'} onMouseOut={e => e.currentTarget.style.background='transparent'}>
              <Briefcase size={16} /> Marketing & Sales
            </button>
          </div>
        </div>

        {/* Cross Module Intelligence */}
        <div>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
            Cross-Module Intelligence
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {data.crossModuleSignals.map((signal, index) => (
              <motion.div 
                key={signal.module}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  padding: '10px 12px', 
                  background: 'var(--bg-surface)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '8px' 
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {getStatusIcon(signal.status, signal.risk)}
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', fontWeight: 500 }}>{signal.module}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', background: 'var(--bg-main)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {signal.contribution}
                  </span>
                  {getTrendIcon(signal.trend)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
