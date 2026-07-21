import React from 'react';
import Card from '../../../../components/ui/Card';
import Badge from '../../../../components/ui/Badge';
import { Sparkles, CheckCircle, AlertTriangle, AlertCircle, Wand2, Info, ArrowUpRight, Check, Activity, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIIntelligencePanel({ analysis, onApplyAction, loadingAction }) {
  
  const getIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle size={16} color="var(--color-success)" />;
      case 'warning': return <AlertTriangle size={16} color="var(--color-warning)" />;
      case 'danger': return <AlertCircle size={16} color="var(--color-danger)" />;
      default: return <Info size={16} color="var(--color-primary)" />;
    }
  };

  const actionButtonStyle = {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', 
    backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', 
    borderRadius: '6px', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-primary)', 
    cursor: 'pointer', width: '100%', justifyContent: 'flex-start'
  };

  if (!analysis) {
    return (
      <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
         <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--color-primary)" /> AI Intelligence
          </h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Select a contact to analyze the email.</p>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', color: 'var(--text-muted)' }}>
          <Activity size={48} style={{ opacity: 0.3 }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="var(--color-primary)" /> AI Intelligence
        </h3>
        <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Real-time personalization insights.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
        
        {/* Personalization Score */}
        <Card style={{ padding: 'var(--space-20)', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-main) 100%)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Personalization Score</span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginTop: '4px' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1, color: analysis.overallScore > 75 ? 'var(--color-success)' : (analysis.overallScore > 50 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
                  {analysis.overallScore}
                </span>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '4px' }}>/ 100</span>
              </div>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: analysis.overallScore > 75 ? 'rgba(34,197,94,0.1)' : 'rgba(234,179,8,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 700, color: analysis.overallScore > 75 ? 'var(--color-success)' : 'var(--color-warning)' }}>
              {analysis.letterGrade}
            </div>
          </div>

          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border-divider)', borderRadius: '3px', marginBottom: '12px', overflow: 'hidden' }}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${analysis.overallScore}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ height: '100%', backgroundColor: analysis.overallScore > 75 ? 'var(--color-success)' : (analysis.overallScore > 50 ? 'var(--color-warning)' : 'var(--color-danger)'), borderRadius: '3px' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Readability: <strong style={{ color: 'var(--text-primary)' }}>{analysis.readabilityScore}/100</strong></span>
            <span style={{ color: 'var(--text-secondary)' }}>Tone: <strong style={{ color: 'var(--text-primary)' }}>{analysis.tone}</strong></span>
          </div>
        </Card>

        {/* Validations */}
        {analysis.validations.length > 0 && (
          <div>
            <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
               Variable Validation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {analysis.validations.map((val, idx) => (
                <div key={idx} style={{ padding: '10px 12px', backgroundColor: `var(--bg-${val.type}-light, rgba(239,68,68,0.05))`, border: `1px solid rgba(239,68,68,0.2)`, borderRadius: '6px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ marginTop: '2px' }}>{getIcon(val.type)}</div>
                  <span style={{ fontSize: '0.875rem', color: `var(--color-${val.type})`, lineHeight: 1.4 }}>{val.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Recommendations */}
        {analysis.recommendations.length > 0 && (
          <div>
             <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Recommendations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {analysis.recommendations.map((rec, idx) => (
                <Card key={idx} style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', borderLeft: '3px solid var(--color-primary)' }}>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{rec.text}</p>
                  {rec.action && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button 
                        disabled={loadingAction}
                        onClick={() => onApplyAction(rec.action)}
                        style={{ background: 'var(--bg-main)', border: '1px solid var(--border-divider)', padding: '4px 10px', borderRadius: '4px', color: 'var(--color-primary)', cursor: loadingAction ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, opacity: loadingAction ? 0.5 : 1 }}
                      >
                        <Sparkles size={12} /> Apply Fix
                      </button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* AI Actions */}
        <div>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Wand2 size={16} /> AI Actions
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button onClick={() => onApplyAction('GENERATE_GREETING')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><Sparkles size={14} color="var(--color-primary)" /> Greeting</button>
            <button onClick={() => onApplyAction('SHORTEN')} disabled={loadingAction} style={{...actionButtonStyle, opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm"><BarChart2 size={14} /> Shorten</button>
            <button onClick={() => onApplyAction('FRIENDLY_TONE')} disabled={loadingAction} style={{...actionButtonStyle, gridColumn: 'span 2', justifyContent: 'center', opacity: loadingAction ? 0.5 : 1}} className="hover:shadow-sm">Make it Friendly</button>
          </div>
        </div>

      </div>
    </div>
  );
}
