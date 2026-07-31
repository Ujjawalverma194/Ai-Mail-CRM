import React, { useState, useEffect } from 'react';
import ValidationExplorerPanel from '../components/ValidationExplorerPanel';
import ValidationDashboard from '../components/ValidationDashboard';
import AIValidationCopilot from '../components/AIValidationCopilot';
import { mockValidationService } from '../services/mockValidationService';
import { toast } from 'react-toastify';

export default function ValidationWorkspace() {
  const [jobs, setJobs] = useState(null);
  const [contacts, setContacts] = useState(null);
  const [activeContactId, setActiveContactId] = useState(null);
  
  const [dashboardData, setDashboardData] = useState(null);
  const [contactDetails, setContactDetails] = useState(null);
  
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  // Load jobs and contacts on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [loadedJobs, loadedContacts] = await Promise.all([
          mockValidationService.getValidationJobs(),
          mockValidationService.getContacts('job_all')
        ]);
        setJobs(loadedJobs);
        setContacts(loadedContacts);
      } catch (err) {
        toast.error("Failed to load validation data.");
      }
    }
    loadData();
  }, []);

  // Load dashboard or specific contact details based on activeContactId
  useEffect(() => {
    async function loadPanelData() {
      try {
        if (activeContactId) {
          const details = await mockValidationService.getContactDetails(activeContactId);
          setContactDetails(details);
          setDashboardData(null); // Clear general dashboard
        } else {
          const data = await mockValidationService.getDashboardData();
          setDashboardData(data);
          setContactDetails(null); // Clear specific contact details
        }
      } catch (err) {
        toast.error("Failed to load intelligence data.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadPanelData();
  }, [activeContactId]);

  const handleApplyAction = async (actionId) => {
    setLoadingAction(actionId);
    
    // Simulate AI processing delay
    setTimeout(() => {
      setContactDetails(prev => {
        if (!prev) return prev;
        const newData = { ...prev };
        
        // Remove the applied recommendation
        if (newData.copilot && newData.copilot.recommendations) {
          newData.copilot.recommendations = newData.copilot.recommendations.filter(r => r.id !== actionId);
          
          if (actionId === 'rec_1') {
            if (newData.profile.riskScore < 50) {
              toast.success("Risky contact suppressed from active campaigns.");
              newData.profile.status = 'Suppressed';
            } else {
              toast.success("Contact added to VIP Nurture sequence.");
            }
          } else if (actionId === 'rec_2') {
            toast.success("Domain health report exported.");
          }
        }
        
        return newData;
      });
      
      setLoadingAction(false);
    }, 1200);
  };

  if (loadingInitial) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', border: '4px solid var(--border-color)', borderTopColor: 'var(--primary-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>Analyzing List Hygiene...</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Validating syntax, MX records, and domain health...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden', background: 'var(--background-color)' }}>
      
      {/* LEFT PANEL */}
      <div style={{ width: '250px', borderRight: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '16px', overflowY: 'auto' }}>
        <ValidationExplorerPanel 
          jobs={jobs}
          contacts={contacts}
          activeContactId={activeContactId}
          setActiveContactId={setActiveContactId}
        />
      </div>

      {/* CENTER PANEL */}
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto', overflowX: 'hidden', minWidth: 0, position: 'relative' }}>
        <ValidationDashboard 
          dashboardData={dashboardData}
          contactDetails={contactDetails}
        />
      </div>

      {/* RIGHT PANEL (Only visible if a specific contact is selected, OR show a global copilot) */}
      <div style={{ width: '260px', borderLeft: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '16px', overflowY: 'auto' }}>
        {activeContactId && contactDetails ? (
          <AIValidationCopilot 
            copilotData={contactDetails?.copilot}
            onApplyAction={handleApplyAction}
            loadingAction={loadingAction}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>Select a specific contact from the explorer to view detailed health breakdown and AI recommendations.</p>
          </div>
        )}
      </div>

    </div>
  );
}
