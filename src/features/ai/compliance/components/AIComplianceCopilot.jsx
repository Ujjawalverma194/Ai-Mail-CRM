import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldAlert, AlertTriangle, Zap, CheckCircle, ChevronRight, Loader2, ArrowRightCircle } from 'lucide-react';

export default function AIComplianceCopilot({ copilotData, onApplyAction, loadingAction }) {
  if (!copilotData) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sparkles size={18} color="var(--primary-color)" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>Compliance Copilot</h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>AI-powered policy intelligence</p>
        </div>
      </div>

      {/* Summary Alert */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          background: copilotData.criticalIssues > 0 ? 'var(--danger-light)' : copilotData.warnings > 0 ? 'var(--warning-light)' : 'var(--success-light)', 
          padding: '16px', 
          borderRadius: '12px',
          border: `1px solid ${copilotData.criticalIssues > 0 ? 'var(--danger-color)' : copilotData.warnings > 0 ? 'var(--warning-color)' : 'var(--success-color)'}`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          {copilotData.criticalIssues > 0 ? <ShieldAlert size={20} color="var(--danger-color)" /> : copilotData.warnings > 0 ? <AlertTriangle size={20} color="var(--warning-color)" /> : <CheckCircle size={20} color="var(--success-color)" />}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: copilotData.criticalIssues > 0 ? 'var(--danger-color)' : copilotData.warnings > 0 ? 'var(--warning-color)' : 'var(--success-color)', marginBottom: '4px' }}>
              {copilotData.criticalIssues > 0 ? 'Critical Violations Detected' : copilotData.warnings > 0 ? 'Compliance Warnings' : 'All Checks Passed'}
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
              {copilotData.criticalIssues > 0 
                ? `Found ${copilotData.criticalIssues} critical legal violations and ${copilotData.warnings} warnings.`
                : copilotData.warnings > 0 
                  ? `Campaign is legally compliant, but has ${copilotData.warnings} accessibility warnings.`
                  : 'Campaign meets all legal, accessibility, and brand guidelines.'
              }
            </p>
          </div>
        </div>
      </motion.div>

      {/* Confidence Score */}
      <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>AI Confidence Score</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-color)' }}>{copilotData.confidenceScore}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', borderRadius: '4px', background: 'var(--border-color)', overflow: 'hidden' }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${copilotData.confidenceScore}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{ height: '100%', background: 'var(--primary-color)', borderRadius: '4px' }}
          />
        </div>
      </div>

      {/* Recommendations */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={16} style={{ color: 'var(--warning-color)' }} />
          Actionable Insights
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
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success-color)' }}>{rec.improvement}</span>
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
              No critical issues found. Your campaign is optimized for enterprise compliance.
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Quick Actions</h3>
        {[
          'Run Full Compliance Scan',
          'Verify Authentication',
          'Generate Compliance Report'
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
