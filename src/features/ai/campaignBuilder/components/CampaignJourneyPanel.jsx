import React from 'react';
import { CheckCircle, Circle, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CampaignJourneyPanel({ steps, activeStep, onStepClick }) {
  
  if (!steps || steps.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>Campaign Journey</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>11-stage orchestration workflow</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
          
          {/* Vertical progress line */}
          <div style={{ position: 'absolute', top: '16px', bottom: '16px', left: '11px', width: '2px', background: 'var(--border-color)', zIndex: 0 }} />

          {steps.map((step, index) => {
            const isActive = step.id === activeStep;
            const isCompleted = step.status === 'completed' || step.id < activeStep;
            const isPending = !isActive && !isCompleted;

            return (
              <motion.button
                key={step.id}
                onClick={() => onStepClick(step.id)}
                disabled={isPending && step.id !== activeStep}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '12px 0',
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  cursor: (isPending && step.id !== activeStep) ? 'not-allowed' : 'pointer',
                  position: 'relative',
                  zIndex: 1,
                  opacity: (isPending && step.id !== activeStep) ? 0.6 : 1
                }}
              >
                <div style={{ 
                  background: 'var(--bg-surface)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  marginTop: '2px',
                  color: isActive ? 'var(--color-primary)' : isCompleted ? 'var(--color-success)' : 'var(--text-secondary)'
                }}>
                  {isCompleted && !isActive ? (
                    <CheckCircle size={24} />
                  ) : isActive ? (
                    <PlayCircle size={24} fill="var(--color-primary-light)" />
                  ) : (
                    <Circle size={24} />
                  )}
                </div>
                <div>
                  <div style={{ 
                    fontSize: '0.875rem', 
                    fontWeight: isActive ? 600 : 500, 
                    color: isActive ? 'var(--color-primary)' : 'var(--text-primary)' 
                  }}>
                    {step.title}
                  </div>
                  {isActive && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Currently active step
                    </div>
                  )}
                  {isCompleted && !isActive && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px' }}>
                      Completed
                    </div>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  );
}
