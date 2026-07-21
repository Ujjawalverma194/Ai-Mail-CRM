import React from 'react';
import Card from '../../../../components/ui/Card';
import { Sparkles, CheckCircle, AlertTriangle, AlertCircle, Wand2, Info, Activity, Users, Mail, MousePointer, Percent } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AISegmentationIntelligence({ analysis, onApplyAction, loadingAction }) {
  
  if (!analysis) {
    return (
      <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
         <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--color-primary)" /> AI Intelligence
          </h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Analyzing segment conditions...</p>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', color: 'var(--text-muted)' }}>
          <Activity size={48} style={{ opacity: 0.3 }} />
        </div>
      </div>
    );
  }

  const { metrics, health, recommendations } = analysis;

  const actionButtonStyle = {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', 
    backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', 
    borderRadius: '6px', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-primary)', 
    cursor: 'pointer', width: '100%', justifyContent: 'flex-start'
  };

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="var(--color-primary)" /> AI Intelligence
        </h3>
        <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Predictive audience insights.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* Core Metrics */}
        <Card style={{ padding: 'var(--space-16)', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Users size={12}/> Est. Size</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{metrics.estimatedSize.toLocaleString()}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Activity size={12}/> Quality Score</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: metrics.qualityScore > 75 ? 'var(--color-success)' : (metrics.qualityScore > 50 ? 'var(--color-warning)' : 'var(--color-danger)') }}>{metrics.qualityScore}/100</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={12}/> Pred. Open</span>
              <span style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{metrics.openRate}%</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><MousePointer size={12}/> Pred. CTR</span>
              <span style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{metrics.ctr}%</span>
            </div>

          </div>
        </Card>

        {/* AI Recommendations */}
        {recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Recommendations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.map((rec, idx) => (
                <Card key={idx} style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', borderLeft: '3px solid var(--color-primary)' }}>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{rec.text}</p>
                  {rec.action && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button 
                        disabled={loadingAction}
                        onClick={() => onApplyAction(rec.action)}
                        style={{ background: 'var(--bg-main)', border: '1px solid var(--border-divider)', padding: '4px 10px', borderRadius: '4px', color: 'var(--color-primary)', cursor: loadingAction ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, opacity: loadingAction ? 0.5 : 1 }}
                      >
                        <Sparkles size={12} /> Apply Filter
                      </button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* AI Copilot Actions */}
        <div>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Wand2 size={16} /> AI Actions
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => onApplyAction('VIP_CUSTOMERS')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Sparkles size={14} color="var(--color-primary)" /> Find VIP Customers</button>
            <button onClick={() => onApplyAction('INACTIVE_USERS')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Sparkles size={14} color="var(--color-primary)" /> Find Inactive Users</button>
            <button onClick={() => onApplyAction('OPTIMIZE')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Activity size={14} color="var(--color-primary)" /> Optimize Segment</button>
          </div>
        </div>

        {/* Segment Health */}
        <div>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Health Diagnostics
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8125rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Coverage</span>
              <span style={{ fontWeight: 600 }}>{health.coverage}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Accuracy</span>
              <span style={{ fontWeight: 600 }}>{health.accuracy}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Duplicates</span>
              <span style={{ fontWeight: 600, color: health.duplicates > 10 ? 'var(--color-warning)' : 'var(--text-primary)' }}>{health.duplicates}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
