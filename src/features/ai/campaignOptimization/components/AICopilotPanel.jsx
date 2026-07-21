import React from 'react';
import Card from '../../../../components/ui/Card';
import { Sparkles, Activity, Target, Zap, Clock, TrendingUp, Search, PenTool, CheckCircle, ArrowRight } from 'lucide-react';

export default function AICopilotPanel({ analysis, onApplyAction, loadingAction }) {
  
  if (!analysis) {
    return (
      <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
         <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--color-primary)" /> AI Copilot
          </h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Select a campaign to optimize.</p>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', color: 'var(--text-muted)' }}>
          <Activity size={48} style={{ opacity: 0.3 }} />
        </div>
      </div>
    );
  }

  const { summary, recommendations, history } = analysis;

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
        <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Intelligent campaign recommendations.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* History / Comparison */}
        {history && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', backgroundColor: 'var(--bg-main)', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <Clock size={14} /> Last Run:
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{history.previousScore}</span>
              <ArrowRight size={14} color="var(--text-muted)" />
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {history.delta} <TrendingUp size={14} />
              </span>
            </div>
          </div>
        )}

        {/* AI Summary */}
        <Card style={{ padding: '16px', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)', borderLeft: '3px solid var(--color-primary)' }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={16} color="var(--color-primary)" /> Executive Summary
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8125rem' }}>
            <div>
              <span style={{ fontWeight: 600, color: 'var(--color-success)', display: 'block', marginBottom: '2px' }}>Strengths:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{summary.strengths}</span>
            </div>
            <div>
              <span style={{ fontWeight: 600, color: 'var(--color-danger)', display: 'block', marginBottom: '2px' }}>Weaknesses:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{summary.weaknesses}</span>
            </div>
            <div style={{ marginTop: '4px', paddingTop: '12px', borderTop: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Recommendation:</span>
               <span style={{ padding: '4px 8px', borderRadius: '4px', backgroundColor: summary.launchRecommendation.includes('Ready') ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)', color: summary.launchRecommendation.includes('Ready') ? 'var(--color-success)' : 'var(--color-warning)', fontWeight: 600 }}>{summary.launchRecommendation}</span>
            </div>
          </div>
        </Card>

        {/* Actionable Recommendations */}
        {recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Optimization Steps
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.map((rec, idx) => (
                <Card key={idx} style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: rec.priority === 'High' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)', color: rec.priority === 'High' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
                       {rec.priority} Priority
                     </span>
                     <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                       <TrendingUp size={12} /> {rec.impact}
                     </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{rec.text}</p>
                  {rec.action && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '4px' }}>
                      <button 
                        disabled={loadingAction}
                        onClick={() => onApplyAction(rec.action)}
                        style={{ background: 'var(--color-primary)', border: 'none', padding: '6px 12px', borderRadius: '4px', color: '#fff', cursor: loadingAction ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, opacity: loadingAction ? 0.7 : 1 }}
                        className="hover:shadow-md"
                      >
                        <Sparkles size={12} /> Apply Suggestion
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
            <Zap size={16} /> Quick Actions
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => onApplyAction('OPTIMIZE_ALL')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Sparkles size={14} color="var(--color-primary)" /> Optimize Entire Campaign</button>
            <button onClick={() => onApplyAction('REWRITE_EMAIL')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><PenTool size={14} color="var(--color-primary)" /> Rewrite Email Body</button>
            <button onClick={() => onApplyAction('IMPROVE_AUDIENCE')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Target size={14} color="var(--color-primary)" /> Improve Targeting</button>
          </div>
        </div>

      </div>
    </div>
  );
}
