import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { Loader2, Plus, ArrowRight } from 'lucide-react';
import { mockCampaignBuilderService } from '../services/mockCampaignBuilderService';
import CampaignJourneyPanel from '../components/CampaignJourneyPanel';
import CampaignWorkflowCanvas from '../components/CampaignWorkflowCanvas';
import CampaignOrchestratorPanel from '../components/CampaignOrchestratorPanel';

export default function CampaignBuilderWorkspace() {
  const [loading, setLoading] = useState(true);
  const [steps, setSteps] = useState([]);
  const [readiness, setReadiness] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const [stepsData, readinessData] = await Promise.all([
          mockCampaignBuilderService.getStepsData(),
          mockCampaignBuilderService.getCampaignReadiness()
        ]);
        setSteps(stepsData);
        setReadiness(readinessData);
        
        // Find first active/pending step to resume
        const resumeStep = stepsData.find(s => s.status === 'active' || s.status === 'pending');
        if (resumeStep) setActiveStep(resumeStep.id);
        
      } catch (err) {
        toast.error("Failed to load campaign data.");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px' }}>
        <Loader2 size={48} color="var(--color-primary)" className="spin" />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>Loading Orchestrator...</h2>
      </div>
    );
  }

  // Premium Empty State
  if (!hasStarted) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--bg-main)', padding: '24px' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ maxWidth: '600px', width: '100%', background: 'var(--bg-surface)', padding: '48px', borderRadius: '24px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', border: '1px solid var(--border-color)' }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto' }}>
            <ArrowRight size={40} color="var(--color-primary)" />
          </div>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 800, 
            background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--color-primary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '16px' 
          }}>
            AI Campaign Orchestrator
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-primary)', opacity: 0.85, marginBottom: '32px', lineHeight: 1.6 }}>
            Harness the power of 15 specialized AI modules to build, personalize, validate, and optimize your campaign in one unified workflow.
          </p>
          <button 
            onClick={() => setHasStarted(true)}
            style={{ padding: '16px 32px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '12px', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', margin: '0 auto', transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: '0 10px 30px rgba(var(--primary-color-rgb), 0.3)' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Plus size={24} /> Create AI Campaign
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden', background: 'var(--bg-main)' }}>
      
      {/* Left Panel: Journey */}
      <div style={{ width: '280px', borderRight: '1px solid var(--border-color)', background: 'var(--bg-surface)', padding: '24px', overflowY: 'auto', flexShrink: 0 }}>
        <CampaignJourneyPanel 
          steps={steps}
          activeStep={activeStep}
          onStepClick={(id) => setActiveStep(id)}
        />
      </div>

      {/* Center Panel: Canvas */}
      <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
        <CampaignWorkflowCanvas 
          activeStep={activeStep}
          steps={steps}
        />
      </div>

      {/* Right Panel: Orchestrator */}
      <div style={{ width: '320px', borderLeft: '1px solid var(--border-color)', background: 'var(--bg-surface)', padding: '24px', overflowY: 'auto', flexShrink: 0 }}>
        <CampaignOrchestratorPanel 
          readiness={readiness}
        />
      </div>

    </div>
  );
}
