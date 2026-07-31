import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Users, Wand2, ShieldCheck, MailCheck, ShieldAlert, Activity, Target, Zap, CheckCircle2 } from 'lucide-react';

export default function CampaignWorkflowCanvas({ activeStep, steps }) {
  
  if (!steps || steps.length === 0) return null;

  const currentStep = steps.find(s => s.id === activeStep) || steps[0];

  const renderStepIcon = (id) => {
    switch (id) {
      case 1: return <FileText size={24} color="var(--color-primary)" />;
      case 2: return <Users size={24} color="var(--color-primary)" />;
      case 3: return <Wand2 size={24} color="var(--color-primary)" />;
      case 4: return <Zap size={24} color="var(--color-primary)" />;
      case 5: return <MailCheck size={24} color="var(--color-primary)" />;
      case 6: return <ShieldAlert size={24} color="var(--color-primary)" />;
      case 7: return <Target size={24} color="var(--color-primary)" />;
      case 8: return <ShieldCheck size={24} color="var(--color-primary)" />;
      case 9: return <Activity size={24} color="var(--color-primary)" />;
      case 10: return <CheckCircle2 size={24} color="var(--color-primary)" />;
      default: return <Wand2 size={24} color="var(--color-primary)" />;
    }
  };

  const renderStepContent = () => {
    switch(currentStep.id) {
      case 1: // Details
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Campaign Name</div>
              <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{currentStep.data.name}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Objective</div>
              <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{currentStep.data.objective}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Sender Identity</div>
              <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{currentStep.data.sender}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Tags</div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                {currentStep.data.tags.map(tag => (
                  <span key={tag} style={{ fontSize: '0.75rem', background: 'var(--bg-main)', padding: '2px 8px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        );
      case 2: // Audience
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)' }}>{currentStep.data.totalContacts.toLocaleString()}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Total Contacts</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-success)' }}>{currentStep.data.activeContacts.toLocaleString()}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Active Contacts</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#F59E0B' }}>{currentStep.data.qualityScore}/100</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Quality Score</div>
            </div>
          </div>
        );
      case 3: // Content
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Subject Line</div>
              <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{currentStep.data.subjectLine}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Preview Text</div>
              <div style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>{currentStep.data.previewText}</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1, background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Tone</div>
                <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{currentStep.data.tone}</div>
              </div>
              <div style={{ flex: 1, background: 'var(--bg-surface)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Length</div>
                <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>{currentStep.data.bodyLength}</div>
              </div>
            </div>
          </div>
        );
      case 10: // Final Review
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ padding: '24px', background: 'var(--color-primary-light)', borderRadius: '12px', border: '1px solid var(--color-primary)', textAlign: 'center' }}>
              <CheckCircle2 size={48} color="var(--color-primary)" style={{ margin: '0 auto 12px auto' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '8px' }}>Executive Pre-launch Checklist Passed</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>All AI models have analyzed and approved the campaign configuration.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
               {[
                 { label: 'Audience Validation', status: 'Passed' },
                 { label: 'Content Originality', status: 'Passed' },
                 { label: 'Spam Check', status: 'Passed' },
                 { label: 'Infrastructure Warm-up', status: 'Ready' }
               ].map(item => (
                 <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                   <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{item.label}</span>
                   <span style={{ fontSize: '0.875rem', color: 'var(--color-success)', fontWeight: 600 }}>{item.status}</span>
                 </div>
               ))}
            </div>
          </div>
        );
      default:
        return (
          <div style={{ background: 'var(--bg-surface)', padding: '24px', borderRadius: '12px', border: '1px dashed var(--border-color)' }}>
            <pre style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0, whiteSpace: 'pre-wrap' }}>
              {JSON.stringify(currentStep.data, null, 2)}
            </pre>
          </div>
        );
    }
  };

  return (
    <div style={{ height: '100%', padding: '24px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          style={{ flex: 1 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {renderStepIcon(currentStep.id)}
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '4px' }}>Step {currentStep.id} of {steps.length}</div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{currentStep.title}</h1>
            </div>
          </div>

          <div style={{ maxWidth: '800px' }}>
             {renderStepContent()}
          </div>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
