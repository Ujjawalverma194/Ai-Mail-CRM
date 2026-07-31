import React from 'react';
import Card from '../../../../components/ui/Card';
import { Sparkles, Activity, ShieldAlert, Zap, TrendingUp, History, Settings, PlayCircle, PauseCircle } from 'lucide-react';

export default function AIReputationCopilot({ data, onApplyAction, loadingAction }) {
  
  if (!data) {
    return (
      <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
         <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--color-primary)" /> AI Copilot
          </h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Select a mailbox.</p>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', color: 'var(--text-muted)' }}>
          <ShieldAlert size={48} style={{ opacity: 0.3 }} />
        </div>
      </div>
    );
  }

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
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Reputation Intelligence.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* Overall Health Score */}
        <Card style={{ padding: '16px', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)', borderLeft: `3px solid ${overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)')}` }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <Activity size={16} color="var(--color-primary)" /> Delivery Health
          </h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
            <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, color: overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
              {overview.healthScore}
            </div>
            <div style={{ paddingBottom: '6px' }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>/ 100</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{overview.riskLevel}</div>
            </div>
          </div>
        </Card>

        {/* Actionable Recommendations */}
        {recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                AI Recommendations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.map((rec, idx) => (
                <Card key={idx} style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', borderLeft: `3px solid ${rec.priority === 'High' ? 'var(--color-danger)' : (rec.priority === 'Medium' ? 'var(--color-warning)' : 'var(--color-success)')}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: rec.priority === 'High' ? 'var(--color-danger)' : (rec.priority === 'Medium' ? 'var(--color-warning)' : 'var(--text-muted)') }}>{rec.priority} PRIORITY</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{rec.text}</p>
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
            <button onClick={() => onApplyAction('OPTIMIZE_AUTH')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><ShieldAlert size={14} color="var(--color-primary)" /> Optimize Authentication</button>
            <button onClick={() => onApplyAction('INCREASE_LIMIT')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><TrendingUp size={14} color="var(--color-primary)" /> Increase Daily Limit</button>
            <button onClick={() => onApplyAction('PAUSE_ALL')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><PauseCircle size={14} color="var(--color-primary)" /> Pause Warm-up</button>
            <button onClick={() => onApplyAction('RESUME_ALL')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><PlayCircle size={14} color="var(--color-primary)" /> Resume Warm-up</button>
          </div>
        </div>

        {/* History */}
        <div>
           <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <History size={16} /> History (30 Days)
          </h4>
          <Card style={{ padding: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Previous Score</span>
              <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>{history.previousScore}</span>
            </div>
            <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-divider)', margin: '8px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Improvement</span>
              <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: history.delta.startsWith('+') ? 'var(--color-success)' : 'var(--color-danger)' }}>{history.delta}</span>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
