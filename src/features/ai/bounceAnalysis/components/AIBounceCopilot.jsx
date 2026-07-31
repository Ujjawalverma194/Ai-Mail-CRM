import React from 'react';
import Card from '../../../../components/ui/Card';
import { Sparkles, ShieldAlert, Zap, History, ShieldCheck, AlertOctagon, Activity } from 'lucide-react';

export default function AIBounceCopilot({ data, onApplyAction, loadingAction }) {
  
  if (!data) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const { overview, recommendations, history } = data;

  const actionButtonStyle = {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', 
    backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', 
    borderRadius: '6px', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-primary)', 
    cursor: 'pointer', width: '100%', justifyContent: 'flex-start'
  };

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)', overflowX: 'hidden' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
          <Sparkles size={18} color="var(--color-primary)" /> AI Copilot
        </h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Failure Resolution Intelligence.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* Overall Health Score */}
        <Card style={{ padding: '16px', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)', borderLeft: `3px solid ${overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)')}` }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <Activity size={16} color="var(--color-primary)" /> Deliverability Health
          </h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', marginBottom: '12px' }}>
            <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, color: overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
              {overview.healthScore}
            </div>
            <div style={{ paddingBottom: '6px' }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>/ 100</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Risk: {overview.riskLevel}</div>
            </div>
          </div>
          <div style={{ fontSize: '0.8125rem', padding: '8px', backgroundColor: 'var(--bg-main)', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Primary Issue: </span>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{overview.primaryCause}</span>
          </div>
        </Card>

        {/* Actionable Recommendations */}
        {recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                Recovery Recommendations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.map((rec, idx) => (
                <Card key={idx} style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', borderLeft: `3px solid ${rec.priority === 'High' ? 'var(--color-danger)' : (rec.priority === 'Medium' ? 'var(--color-warning)' : 'var(--color-success)')}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: rec.priority === 'High' ? 'var(--color-danger)' : (rec.priority === 'Medium' ? 'var(--color-warning)' : 'var(--text-muted)') }}>{rec.priority} PRIORITY</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{rec.text}</p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Activity size={12}/> Impact: {rec.impact}
                  </div>
                  {rec.action && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                      <button 
                        disabled={loadingAction}
                        onClick={() => onApplyAction(rec.action)}
                        style={{ background: 'var(--bg-main)', border: '1px solid var(--border-divider)', padding: '6px 12px', borderRadius: '4px', color: 'var(--text-primary)', cursor: loadingAction ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, opacity: loadingAction ? 0.7 : 1 }}
                        className="hover:shadow-sm"
                      >
                        <Sparkles size={12} color="var(--color-primary)" /> Apply Fix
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
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <Zap size={16} /> Quick Actions
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => onApplyAction('CLEAN_LIST')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><ShieldAlert size={14} color="var(--color-primary)" /> Clean Invalid Addresses</button>
            <button onClick={() => onApplyAction('RETRY_QUEUE')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Activity size={14} color="var(--color-primary)" /> Retry Soft Bounces</button>
            <button onClick={() => onApplyAction('PAUSE_MS')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><AlertOctagon size={14} color="var(--color-primary)" /> Pause Throttled Traffic</button>
          </div>
        </div>

        {/* History */}
        <div>
           <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <History size={16} /> Bounce History
          </h4>
          <Card style={{ padding: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Previous Rate</span>
              <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>{history.previousBounceRate}</span>
            </div>
            <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-divider)', margin: '8px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Current Rate</span>
              <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: history.delta.startsWith('+') ? 'var(--color-danger)' : 'var(--color-success)' }}>{history.currentBounceRate} <span style={{fontSize:'0.75rem', fontWeight: 500}}>({history.delta})</span></span>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
