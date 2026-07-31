import React, { useState } from 'react';
import { Brain, FileText, Settings, ShieldAlert, ArrowRight, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { mockExecutiveService } from '../services/mockExecutiveService';

export default function AIExecutiveAdvisor({ copilotData }) {
  const [loadingAction, setLoadingAction] = useState(false);

  if (!copilotData) return null;

  const handleGenerateReport = async () => {
    setLoadingAction(true);
    try {
      await mockExecutiveService.generateBoardReport();
      toast.success("Executive Board Report generated and saved to Documents.");
    } catch (e) {
      toast.error("Failed to generate report.");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleReviewClick = (title) => {
    toast.info(`Reviewing: ${title}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--color-primary) 100%)', padding: '20px', borderRadius: '12px', color: 'white', margin: '-4px' }}>
        <Brain size={32} color="white" />
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0 }}>Executive AI Advisor</h2>
          <p style={{ fontSize: '0.8125rem', opacity: 0.9, margin: 0 }}>Strategic intelligence</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Board Readiness */}
        <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Board Readiness</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-success)' }}>{copilotData.boardReadiness}</div>
          </div>
          <Target size={32} color="var(--color-success)" />
        </div>

        {/* Executive Summary */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Platform Summary</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, background: 'var(--bg-main)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid var(--color-primary)' }}>
            {copilotData.executiveSummary}
          </p>
        </div>

        {/* Strategic Risks */}
        {copilotData.strategicRisks && copilotData.strategicRisks.length > 0 && (
          <div>
             <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
               <ShieldAlert size={14} color="var(--color-warning)" /> Strategic Risks
             </h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
               {copilotData.strategicRisks.map((risk, i) => (
                 <div key={i} style={{ background: 'var(--color-warning-light)', border: '1px solid var(--color-warning)', padding: '10px', borderRadius: '6px' }}>
                   <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>{risk.category}</div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{risk.description}</div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* Actionable AI Recommendations */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Growth Priorities</span>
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
                  border: `1px solid var(--color-primary)`, 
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
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)' }}>Impact: {rec.impact}</span>
                  <button 
                    onClick={() => handleReviewClick(rec.title)}
                    style={{ 
                      background: 'var(--color-primary-light)', 
                      color: 'var(--color-primary)', 
                      border: 'none', 
                      borderRadius: '4px', 
                      padding: '4px 12px', 
                      fontSize: '0.75rem', 
                      fontWeight: 600, 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    Review <ArrowRight size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Quick Actions Footer */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button 
          onClick={handleGenerateReport}
          disabled={loadingAction}
          style={{ width: '100%', padding: '12px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.875rem', fontWeight: 600, cursor: loadingAction ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(var(--color-primary-rgb), 0.3)' }}
        >
          {loadingAction ? <Zap size={16} className="spin" /> : <FileText size={16} />} 
          {loadingAction ? 'Generating...' : 'Generate Board Report'}
        </button>
        <button style={{ width: '100%', padding: '10px', background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '0.8125rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <Settings size={14} /> Review Executive Settings
        </button>
      </div>

    </div>
  );
}
