import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, ArrowRightCircle, Loader2, TrendingUp, AlertTriangle } from 'lucide-react';

export default function AIValidationCopilot({ copilotData, onApplyAction, loadingAction }) {
  if (!copilotData) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sparkles size={18} color="var(--primary-color)" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>Validation Copilot</h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Deliverability Insights</p>
        </div>
      </div>

      {/* Health Status */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          background: copilotData.health === 'Critical' ? 'var(--danger-light)' : copilotData.health === 'Fair' ? 'var(--warning-light)' : 'var(--success-light)', 
          padding: '16px', 
          borderRadius: '12px',
          border: `1px solid ${copilotData.health === 'Critical' ? 'var(--danger-color)' : copilotData.health === 'Fair' ? 'var(--warning-color)' : 'var(--success-color)'}`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          {copilotData.health === 'Critical' ? <AlertTriangle size={20} color="var(--danger-color)" /> : <ShieldCheck size={20} color="var(--success-color)" />}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: copilotData.health === 'Critical' ? 'var(--danger-color)' : copilotData.health === 'Fair' ? 'var(--warning-color)' : 'var(--success-color)', marginBottom: '4px' }}>
              {copilotData.health} Contact Health
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
              {copilotData.summary}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Est. Bounce Drop</span>
          <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '4px' }}><TrendingUp size={16} /> {copilotData.bounceReduction}</span>
        </div>
        <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Confidence</span>
          <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--primary-color)' }}>{copilotData.confidence}</span>
        </div>
      </div>

      {/* AI Recommendations */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={16} style={{ color: 'var(--warning-color)' }} />
          Recommended Actions
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {copilotData.recommendations.map((rec, i) => (
            <motion.div 
              key={rec.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ 
                  fontSize: '0.65rem', padding: '4px 8px', borderRadius: '12px', fontWeight: 600,
                  background: rec.priority === 'High' ? 'var(--danger-light)' : 'var(--warning-light)',
                  color: rec.priority === 'High' ? 'var(--danger-color)' : 'var(--warning-color)'
                }}>
                  {rec.priority} Priority
                </span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{rec.text}</p>
              
              <button 
                onClick={() => onApplyAction(rec.id)}
                disabled={loadingAction === rec.id}
                style={{ 
                  width: '100%', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  background: rec.priority === 'High' ? 'var(--danger-color)' : 'var(--primary-light)', 
                  color: rec.priority === 'High' ? 'white' : 'var(--primary-color)', 
                  border: `1px solid ${rec.priority === 'High' ? 'var(--danger-color)' : 'var(--primary-color)'}`, 
                  borderRadius: '6px',
                  fontSize: '0.875rem', fontWeight: 600, cursor: loadingAction === rec.id ? 'not-allowed' : 'pointer',
                  transition: 'opacity 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.opacity = 0.8}
                onMouseOut={e => e.currentTarget.style.opacity = 1}
              >
                {loadingAction === rec.id ? <Loader2 size={16} className="spin" /> : <ArrowRightCircle size={16} />}
                {loadingAction === rec.id ? 'Applying...' : rec.action}
              </button>
            </motion.div>
          ))}
          {copilotData.recommendations.length === 0 && (
            <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              All recommendations applied! List hygiene is optimized.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
