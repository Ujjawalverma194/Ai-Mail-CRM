import React, { useState, useEffect } from 'react';
import LeadExplorerPanel from '../components/LeadExplorerPanel';
import LeadDashboard from '../components/LeadDashboard';
import AILeadCopilot from '../components/AILeadCopilot';
import { mockLeadScoringService } from '../services/mockLeadScoringService';
import { toast } from 'react-toastify';

export default function LeadScoringWorkspace() {
  const [leadLists, setLeadLists] = useState(null);
  const [leads, setLeads] = useState(null);
  const [activeLeadId, setActiveLeadId] = useState(null);
  
  const [dashboardData, setDashboardData] = useState(null);
  const [leadDetails, setLeadDetails] = useState(null);
  
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  // Load lists and leads on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [lists, loadedLeads] = await Promise.all([
          mockLeadScoringService.getLeadLists(),
          mockLeadScoringService.getLeads('all_leads')
        ]);
        setLeadLists(lists);
        setLeads(loadedLeads);
      } catch (err) {
        toast.error("Failed to load leads.");
      }
    }
    loadData();
  }, []);

  // Load dashboard or specific lead details based on activeLeadId
  useEffect(() => {
    async function loadPanelData() {
      try {
        if (activeLeadId) {
          const details = await mockLeadScoringService.getLeadDetails(activeLeadId);
          setLeadDetails(details);
          setDashboardData(null); // Clear general dashboard
        } else {
          const data = await mockLeadScoringService.getDashboardData();
          setDashboardData(data);
          setLeadDetails(null); // Clear specific lead details
        }
      } catch (err) {
        toast.error("Failed to load intelligence data.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadPanelData();
  }, [activeLeadId]);

  const handleApplyAction = async (actionId) => {
    setLoadingAction(actionId);
    
    // Simulate AI processing delay
    setTimeout(() => {
      setLeadDetails(prev => {
        if (!prev) return prev;
        const newData = { ...prev };
        
        // Remove the applied recommendation
        if (newData.copilot && newData.copilot.recommendations) {
          newData.copilot.recommendations = newData.copilot.recommendations.filter(r => r.id !== actionId);
          
          if (actionId === 'rec_1') {
            // Assign to SDR
            newData.scores.total += 3;
            newData.copilot.confidenceScore = 99;
            newData.profile.stage = 'Sales Accepted Lead';
            toast.success("Lead assigned to SDR. Follow-up meeting scheduled.");
          } else if (actionId === 'rec_2') {
            // Draft Email
            newData.scores.engagement.score += 5;
            newData.scores.total += 2;
            toast.success("Enterprise proposal email drafted and sent.");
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
        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>Analyzing Lead Intelligence...</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Scoring behavior and purchase intent...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden', background: 'var(--background-color)' }}>
      
      {/* LEFT PANEL */}
      <div style={{ width: '250px', borderRight: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '16px', overflowY: 'auto' }}>
        <LeadExplorerPanel 
          leadLists={leadLists}
          leads={leads}
          activeLeadId={activeLeadId}
          setActiveLeadId={setActiveLeadId}
        />
      </div>

      {/* CENTER PANEL */}
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto', overflowX: 'hidden', minWidth: 0, position: 'relative' }}>
        <LeadDashboard 
          dashboardData={dashboardData}
          leadDetails={leadDetails}
        />
      </div>

      {/* RIGHT PANEL (Only visible if a specific lead is selected, OR show a global copilot) */}
      <div style={{ width: '260px', borderLeft: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '16px', overflowY: 'auto' }}>
        {activeLeadId && leadDetails ? (
          <AILeadCopilot 
            copilotData={leadDetails?.copilot}
            onApplyAction={handleApplyAction}
            loadingAction={loadingAction}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>Select a specific lead from the explorer to view AI Sales Copilot recommendations and predictions.</p>
          </div>
        )}
      </div>

    </div>
  );
}
