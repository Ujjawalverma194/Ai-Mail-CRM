import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldAlert, Zap, CheckCircle, ChevronRight, Loader2, ArrowRightCircle, Target, TrendingUp, AlertTriangle } from 'lucide-react';

export default function AILeadCopilot({ copilotData, onApplyAction, loadingAction }) {
  if (!copilotData) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sparkles size={18} color="var(--primary-color)" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>Sales Copilot</h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>AI Lead Intelligence</p>
        </div>
      </div>

      {/* Buying Intent / Health Status */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          background: copilotData.buyingIntent === 'Very High' || copilotData.buyingIntent === 'High' ? 'var(--danger-light)' : 'var(--warning-light)', 
          padding: '16px', 
          borderRadius: '12px',
          border: `1px solid ${copilotData.buyingIntent === 'Very High' || copilotData.buyingIntent === 'High' ? 'var(--danger-color)' : 'var(--warning-color)'}`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <Target size={20} color={copilotData.buyingIntent === 'Very High' || copilotData.buyingIntent === 'High' ? 'var(--danger-color)' : 'var(--warning-color)'} />
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: copilotData.buyingIntent === 'Very High' || copilotData.buyingIntent === 'High' ? 'var(--danger-color)' : 'var(--warning-color)', marginBottom: '4px' }}>
              {copilotData.buyingIntent} Intent Detected
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
              This lead is exhibiting strong buying signals and matches your ideal customer profile. Recommended for immediate sales outreach.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Close Probability</span>
          <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '4px' }}><TrendingUp size={16} /> {copilotData.closeProbability}</span>
        </div>
        <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Expected Rev.</span>
          <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--primary-color)' }}>{copilotData.expectedRevenue}</span>
        </div>
      </div>

      {/* AI Recommendations */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={16} style={{ color: 'var(--warning-color)' }} />
          Recommended Next Actions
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
                  background: 'var(--primary-light)', color: 'var(--primary-color)', border: '1px solid var(--primary-color)', borderRadius: '6px',
                  fontSize: '0.875rem', fontWeight: 600, cursor: loadingAction === rec.id ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={e => !loadingAction && (e.currentTarget.style.background = 'var(--primary-color)', e.currentTarget.style.color = 'white')}
                onMouseOut={e => !loadingAction && (e.currentTarget.style.background = 'var(--primary-light)', e.currentTarget.style.color = 'var(--primary-color)')}
              >
                {loadingAction === rec.id ? <Loader2 size={16} className="spin" /> : <ArrowRightCircle size={16} />}
                {loadingAction === rec.id ? 'Applying...' : rec.action}
              </button>
            </motion.div>
          ))}
          {copilotData.recommendations.length === 0 && (
            <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              All recommendations applied! Lead is ready for closing.
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Sales Actions</h3>
        {[
          'Schedule Follow-up Meeting',
          'Send AI Personalized Email',
          'Export Lead Intelligence'
        ].map((action, i) => (
          <button 
            key={i}
            style={{ width: '100%', padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', transition: 'border-color 0.2s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary-color)'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
          >
            {action} <ChevronRight size={16} color="var(--text-secondary)" />
          </button>
        ))}
      </div>

    </div>
  );
}
