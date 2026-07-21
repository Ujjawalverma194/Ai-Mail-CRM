import React from 'react';
import Card from '../../../../components/ui/Card';
import Badge from '../../../../components/ui/Badge';
import { Lightbulb, History, CheckCircle, AlertCircle, Info, Sparkles, Wand2, Download, Bookmark, Edit3, ShieldAlert, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InsightsPanel({ result, history, onSelectHistory, onApplyFix }) {
  
  const getIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle size={18} color="var(--color-success)" />;
      case 'warning': return <AlertCircle size={18} color="var(--color-warning)" />;
      case 'danger': return <AlertCircle size={18} color="var(--color-danger)" />;
      default: return <Info size={18} color="var(--color-primary)" />;
    }
  };

  const calculateDelta = (current, previous) => {
    if (!previous) return null;
    const diff = current - previous;
    if (diff > 0) return <span style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', fontSize: '0.75rem' }}><ArrowUpRight size={14} /> +{diff}</span>;
    if (diff < 0) return <span style={{ color: 'var(--color-danger)', display: 'flex', alignItems: 'center', fontSize: '0.75rem' }}><ArrowDownRight size={14} /> {diff}</span>;
    return <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>No change</span>;
  };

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
          <Lightbulb size={18} color="var(--color-primary)" /> AI Recommendations
        </h3>
        <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Actionable insights to improve deliverability.</p>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
        
        {/* Recommendations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
          {!result ? (
            <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Run a prediction to see AI recommendations.
            </div>
          ) : (
            result.recommendations.map((rec, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}>
                <Card style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', borderLeft: `4px solid ${rec.type === 'danger' ? 'var(--color-danger)' : (rec.type === 'warning' ? 'var(--color-warning)' : 'var(--color-success)')}` }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ flexShrink: 0, marginTop: '2px' }}>{getIcon(rec.type)}</div>
                    <span style={{ fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-primary)' }}>{rec.text}</span>
                  </div>
                  {rec.actionType && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button onClick={() => onApplyFix && onApplyFix(rec.actionType)} style={{ background: 'var(--bg-main)', border: '1px solid var(--border-divider)', padding: '6px 12px', borderRadius: '4px', color: 'var(--color-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                        <Sparkles size={12} /> Apply AI Fix
                      </button>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))
          )}
        </div>

        {/* Phase 6: Action Center */}
        <div>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Wand2 size={16} /> Action Center
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button style={actionButtonStyle} className="hover:shadow-sm"><Edit3 size={14} color="var(--color-primary)" /> Edit Copy</button>
            <button style={actionButtonStyle} className="hover:shadow-sm"><ShieldAlert size={14} color="var(--color-warning)" /> Spam Test</button>
            <button style={actionButtonStyle} className="hover:shadow-sm"><Download size={14} /> Export</button>
            <button style={actionButtonStyle} className="hover:shadow-sm"><Bookmark size={14} /> Save</button>
          </div>
        </div>
      </div>

      {/* Phase 7: History Comparison */}
      <div style={{ padding: 'var(--space-16)', borderTop: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)' }}>
        <h4 style={{ margin: '0 0 12px', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <History size={16} /> History & Comparison
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto' }}>
          {history.length === 0 ? (
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No recent tests.</span>
          ) : (
            history.map((item, idx) => {
              const prevItem = history[idx + 1];
              const delta = calculateDelta(item.overallScore, prevItem?.overallScore);
              
              return (
                <div 
                  key={idx} 
                  onClick={() => onSelectHistory(item)}
                  style={{ padding: '10px 12px', backgroundColor: 'var(--bg-surface)', borderRadius: '6px', border: '1px solid var(--border-divider)', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  className="hover:shadow-sm transition-all"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ overflow: 'hidden' }}>
                      <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 500, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{item.campaignName}</p>
                      <p style={{ margin: '2px 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                      <Badge variant={item.overallScore > 70 ? 'success' : 'warning'}>{item.overallScore}</Badge>
                      {delta}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}
