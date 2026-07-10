import React, { useState } from 'react';
import { ArrowLeft, Save, Play, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Canvas from '../components/builder/Canvas';
import { toast } from 'react-toastify';
import { automationService } from '../services/automationService';

export default function AutomationBuilder() {
  const navigate = useNavigate();
  const [workflowName, setWorkflowName] = useState('Untitled Automation');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await automationService.createAutomation({
        name: workflowName,
        status: 'Draft',
        triggerType: 'MANUAL',
        config: {},
      });
      toast.success('Automation saved successfully');
      navigate('/automations');
    } catch (error) {
      toast.error(error?.message || 'Failed to save automation');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--bg-main)', overflow: 'hidden' }}>
      
      {/* Top Navbar */}
      <div style={{ height: '60px', backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-divider)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--space-20)', zIndex: 10 }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/automations')}>Exit</Button>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-divider)' }}></div>
          <input 
            type="text" 
            value={workflowName} 
            onChange={(e) => setWorkflowName(e.target.value)}
            style={{ border: 'none', outline: 'none', fontSize: '1rem', fontWeight: 500, backgroundColor: 'transparent', width: '300px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="outline" iconLeft={<Save size={16} />} onClick={handleSave} loading={isSaving}>Save Draft</Button>
          <Button variant="primary" iconLeft={<Play size={16} />}>Activate</Button>
          <Button variant="ghost"><MoreVertical size={16} /></Button>
        </div>

      </div>

      {/* Main Canvas Area */}
      <div style={{ flex: 1, position: 'relative' }}>
        <Canvas />
      </div>

    </div>
  );
}
