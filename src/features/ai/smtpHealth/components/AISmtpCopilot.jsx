import React from 'react';
import Card from '../../../../components/ui/Card';
import { Sparkles, Activity, ShieldAlert, Zap, TrendingUp, History, Settings, PlayCircle, PauseCircle, Server } from 'lucide-react';

export default function AISmtpCopilot({ data, onApplyAction, loadingAction }) {
  
  if (!data) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const { overview, copilot } = data;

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
          <Sparkles size={18} color="var(--color-primary)" /> Infrastructure AI
        </h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Proactive monitoring.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* Overall Health Score */}
        <Card style={{ padding: '16px', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)', borderLeft: `3px solid ${overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)')}` }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <Activity size={16} color="var(--color-primary)" /> Overall Stability
          </h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', marginBottom: '12px' }}>
            <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, color: overview.healthScore > 80 ? 'var(--color-success)' : (overview.healthScore > 60 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
              {overview.healthScore}
            </div>
            <div style={{ paddingBottom: '6px' }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>/ 100</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Risk: {copilot.riskLevel}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8125rem', marginTop: '16px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-divider)' }}>
               <span style={{ color: 'var(--text-muted)' }}>Predicted Capacity</span>
               <span style={{ fontWeight: 600, color: copilot.predictedCapacity.includes('Exceeded') ? 'var(--color-danger)' : 'var(--text-primary)' }}>{copilot.predictedCapacity}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between' }}>
               <span style={{ color: 'var(--text-muted)' }}>Server Stability</span>
               <span style={{ fontWeight: 600, color: copilot.serverStability === 'Unstable' ? 'var(--color-danger)' : 'var(--text-primary)' }}>{copilot.serverStability}</span>
             </div>
          </div>
        </Card>

        {/* Actionable Recommendations */}
        {copilot.recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                AI Recommendations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {copilot.recommendations.map((rec, idx) => (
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
            <button onClick={() => onApplyAction('RESTART_QUEUE')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><History size={14} color="var(--color-primary)" /> Restart Failed Queue</button>
            <button onClick={() => onApplyAction('BALANCE_TRAFFIC')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Activity size={14} color="var(--color-primary)" /> Balance Traffic (Multi-Pool)</button>
            <button onClick={() => onApplyAction('SWITCH_PROVIDER')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Server size={14} color="var(--color-primary)" /> Switch Default Provider</button>
          </div>
        </div>

      </div>
    </div>
  );
}
