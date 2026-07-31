import React from 'react';
import Card from '../../../../components/ui/Card';
import { Sparkles, Activity, MessageSquare, Zap, Clock, User, Building, Heart, AlignLeft, ShieldCheck } from 'lucide-react';

export default function AIReplyCopilot({ data, onApplyAction, loadingAction }) {
  
  if (!data) {
    return (
      <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
         <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--color-primary)" /> AI Copilot
          </h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Select a conversation.</p>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', color: 'var(--text-muted)' }}>
          <MessageSquare size={48} style={{ opacity: 0.3 }} />
        </div>
      </div>
    );
  }
  

  const { context, metrics, recommendations } = data;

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
          <Sparkles size={18} color="var(--color-primary)" /> AI Copilot
        </h3>
        <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Contextual reply intelligence.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* CRM Context */}
        <Card style={{ padding: '16px', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)', borderLeft: '3px solid var(--color-primary)' }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={16} color="var(--color-primary)" /> CRM Context
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8125rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Customer:</span>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{context.customerName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Company:</span>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{context.company}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Status:</span>
              <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>{context.accountStatus}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Lead Score:</span>
              <span style={{ fontWeight: 600, color: context.leadScore > 80 ? 'var(--color-success)' : 'var(--text-primary)' }}>{context.leadScore}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>History:</span>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)', textAlign: 'right', maxWidth: '140px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{context.history}</span>
            </div>
          </div>
        </Card>

        {/* AI Metrics */}
        <div>
           <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Reply Quality
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Card style={{ padding: '12px', display: 'flex', flexDirection: 'column' }}>
               <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><ShieldCheck size={12}/> Tone</span>
               <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>{metrics.tone}</span>
            </Card>
            <Card style={{ padding: '12px', display: 'flex', flexDirection: 'column' }}>
               <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Heart size={12}/> Empathy</span>
               <span style={{ fontSize: '1.25rem', fontWeight: 700, color: metrics.empathyScore > 80 ? 'var(--color-success)' : 'var(--text-primary)', marginTop: '2px' }}>{metrics.empathyScore}</span>
            </Card>
            <Card style={{ padding: '12px', display: 'flex', flexDirection: 'column' }}>
               <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><AlignLeft size={12}/> Clarity</span>
               <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>{metrics.clarityScore}</span>
            </Card>
            <Card style={{ padding: '12px', display: 'flex', flexDirection: 'column' }}>
               <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Activity size={12}/> Engagement</span>
               <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)', marginTop: '2px' }}>{metrics.predictedEngagement}</span>
            </Card>
          </div>
        </div>

        {/* Actionable Recommendations */}
        {recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                AI Recommendations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.map((rec, idx) => (
                <Card key={idx} style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{rec.text}</p>
                  {rec.action && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                      <button 
                        disabled={loadingAction}
                        onClick={() => onApplyAction(rec.action)}
                        style={{ background: 'transparent', border: '1px solid var(--color-primary)', padding: '4px 10px', borderRadius: '4px', color: 'var(--color-primary)', cursor: loadingAction ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, opacity: loadingAction ? 0.7 : 1 }}
                        className="hover:bg-primary-light"
                      >
                        <Sparkles size={12} /> Apply
                      </button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* AI Quick Actions */}
        <div>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={16} /> Quick Edits
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => onApplyAction('SHORTEN')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><AlignLeft size={14} color="var(--color-primary)" /> Make it more concise</button>
            <button onClick={() => onApplyAction('EXPAND')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><MessageSquare size={14} color="var(--color-primary)" /> Expand with details</button>
            <button onClick={() => onApplyAction('TRANSLATE_ES')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Activity size={14} color="var(--color-primary)" /> Translate to Spanish</button>
          </div>
        </div>

      </div>
    </div>
  );
}
