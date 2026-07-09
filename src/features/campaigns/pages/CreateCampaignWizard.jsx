import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, ChevronRight } from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../../../components/ui/Button';

// Wizard Steps
import Step1Info from '../components/wizard/Step1Info';
import Step2Audience from '../components/wizard/Step2Audience';
import Step3Content from '../components/wizard/Step3Content';
import Step4Schedule from '../components/wizard/Step4Schedule';
import Step5Review from '../components/wizard/Step5Review';
import { campaignService } from '../services/campaignService';

const steps = [
  { id: 1, title: 'Information' },
  { id: 2, title: 'Audience' },
  { id: 3, title: 'Content' },
  { id: 4, title: 'Schedule' },
  { id: 5, title: 'Review' }
];

export default function CreateCampaignWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Master state for the wizard
  const [campaignData, setCampaignData] = useState({
    name: '',
    subject: '',
    previewText: '',
    senderName: '',
    senderEmail: '',
    audience: null,
    contentConfigured: false,
    scheduleType: 'now', // 'now', 'later', 'ai'
    scheduledDate: '',
    scheduledTime: ''
  });

  const updateData = (newData) => setCampaignData(prev => ({ ...prev, ...newData }));

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleLaunch = async () => {
    if (!campaignData.name || !campaignData.subject || !campaignData.audience || !campaignData.contentConfigured) {
      toast.error('Please complete all required fields.');
      return;
    }

    setLoading(true);
    try {
      await campaignService.createCampaign({
        name: campaignData.name,
        subject: campaignData.subject,
        audience: campaignData.audience,
        status: campaignData.scheduleType === 'now' ? 'Running' : 'Scheduled',
        scheduledDate: campaignData.scheduleType === 'later' ? (campaignData.scheduledDate + "T" + campaignData.scheduledTime) : null
      });
      toast.success('Campaign launched successfully! 🎉');
      navigate('/campaigns');
    } catch (err) {
      toast.error('Failed to create campaign');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1: return <Step1Info data={campaignData} updateData={updateData} />;
      case 2: return <Step2Audience data={campaignData} updateData={updateData} />;
      case 3: return <Step3Content data={campaignData} updateData={updateData} />;
      case 4: return <Step4Schedule data={campaignData} updateData={updateData} />;
      case 5: return <Step5Review data={campaignData} />;
      default: return null;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Navbar */}
      <div style={{ height: '70px', backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-divider)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--space-32)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/campaigns')}>Exit</Button>
          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-divider)' }}></div>
          <h2 style={{ margin: 0, fontSize: '1.125rem' }}>{campaignData.name || 'Untitled Campaign'}</h2>
        </div>
        
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost">Save as Draft</Button>
          {currentStep === 5 ? (
            <Button variant="primary" onClick={handleLaunch} loading={loading}>Confirm & Launch</Button>
          ) : (
            <Button variant="primary" onClick={nextStep} iconRight={<ChevronRight size={16} />}>Next Step</Button>
          )}
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex' }}>
        {/* Sidebar Stepper */}
        <div style={{ width: '280px', backgroundColor: 'var(--bg-surface)', borderRight: '1px solid var(--border-divider)', padding: 'var(--space-32)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-32)' }}>
            {steps.map(step => {
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '50%', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: isCompleted ? 'var(--color-success)' : isActive ? 'var(--color-primary)' : 'var(--bg-main)',
                    color: (isCompleted || isActive) ? '#fff' : 'var(--text-muted)',
                    fontWeight: 500, transition: 'all 0.3s ease'
                  }}>
                    {isCompleted ? <Check size={16} /> : step.id}
                  </div>
                  <span style={{ fontWeight: isActive ? 600 : 400, color: (isActive || isCompleted) ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: 'var(--space-48)' }}>
          <div style={{ width: '100%', maxWidth: '800px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-48)', paddingTop: 'var(--space-24)', borderTop: '1px solid var(--border-divider)' }}>
              <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>Back</Button>
              {currentStep < 5 && (
                <Button variant="primary" onClick={nextStep}>Continue to {steps[currentStep].title}</Button>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
