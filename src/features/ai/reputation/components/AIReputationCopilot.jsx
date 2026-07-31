import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Brain, ChevronRight, Activity, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { mockReputationService } from '../services/mockReputationService';

export default function AIReputationCopilot({ copilotData }) {
  const [loadingAction, setLoadingAction] = useState(false);

  if (!copilotData) return null;

  const handleApplyRec = async (id) => {
    setLoadingAction(true);
    try {
      await mockReputationService.applyRecommendation(id);
      toast.success("AI Recommendation applied successfully.");
    } catch (e) {
      toast.error("Failed to apply recommendation.");
    } finally {
      setLoadingAction(false);
    }
  };

  const getRiskColor = (level) => {
    if (level === 'Low') return 'var(--color-success)';
    if (level === 'Medium') return 'var(--color-warning)';
    return 'var(--color-danger)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-active) 100%)', padding: '20px', borderRadius: '12px', color: 'white', margin: '-4px' }}>
        <Brain size={32} color="white" />
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0 }}>AI Brand Copilot</h2>
          <p style={{ fontSize: '0.8125rem', opacity: 0.9, margin: 0 }}>Protecting your sender identity</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Risk Level */}
        <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Overall Risk Level</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: getRiskColor(copilotData.overallRisk) }}>{copilotData.overallRisk}</div>
          </div>
          {copilotData.overallRisk === 'Low' ? <ShieldCheck size={32} color="var(--color-success)" /> : <ShieldAlert size={32} color={getRiskColor(copilotData.overallRisk)} />}
        </div>

        {/* Executive Summary */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Executive Summary</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, background: 'var(--bg-main)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid var(--color-primary)' }}>
            {copilotData.executiveSummary}
          </p>
        </div>

        {/* Actionable AI Recommendations */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>AI Recommendations</span>
            <span style={{ fontSize: '0.75rem', background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '2px 8px', borderRadius: '12px' }}>{copilotData.recommendations.length} Active</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {copilotData.recommendations.map((rec, i) => (
              <motion.div 
                key={rec.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ 
                  background: 'var(--bg-surface)', 
                  border: `1px solid ${rec.priority === 'High' ? 'var(--color-danger)' : 'var(--color-primary)'}`, 
                  borderRadius: '8px', 
                  padding: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{rec.title}</h4>
                  <span style={{ 
                    fontSize: '0.65rem', 
                    padding: '2px 6px', 
                    borderRadius: '4px', 
                    background: rec.priority === 'High' ? 'var(--color-danger)' : 'var(--color-primary-light)', 
                    color: rec.priority === 'High' ? 'white' : 'var(--color-primary)', 
                    fontWeight: 600 
                  }}>{rec.priority}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0 0 12px 0', lineHeight: 1.4 }}>{rec.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)' }}>{rec.impact}</span>
                  <button 
                    onClick={() => handleApplyRec(rec.id)}
                    disabled={loadingAction}
                    style={{ 
                      background: 'var(--color-primary)', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px', 
                      padding: '4px 12px', 
                      fontSize: '0.75rem', 
                      fontWeight: 500, 
                      cursor: loadingAction ? 'wait' : 'pointer',
                      opacity: loadingAction ? 0.7 : 1
                    }}
                  >
                    Apply Fix
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Quick Actions Footer */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button style={{ width: '100%', padding: '10px', background: 'transparent', color: 'var(--color-primary)', border: '1px solid var(--color-primary)', borderRadius: '6px', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <Activity size={14} /> Run Reputation Audit
        </button>
      </div>

    </div>
  );
}
