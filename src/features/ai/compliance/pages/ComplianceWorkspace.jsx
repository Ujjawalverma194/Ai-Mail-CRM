import React, { useState, useEffect } from 'react';
import ComplianceExplorerPanel from '../components/ComplianceExplorerPanel';
import ComplianceDashboard from '../components/ComplianceDashboard';
import AIComplianceCopilot from '../components/AIComplianceCopilot';
import { mockComplianceService } from '../services/mockComplianceService';
import { toast } from 'react-toastify';
import { ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ComplianceWorkspace() {
  const [profiles, setProfiles] = useState(null);
  const [activeProfile, setActiveProfile] = useState(null);
  
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  // Load profiles on mount
  useEffect(() => {
    async function loadProfiles() {
      try {
        const data = await mockComplianceService.getProfiles();
        setProfiles(data);
        if (data && data.length > 0) {
          setActiveProfile(data[0]);
        } else {
          setLoadingInitial(false);
        }
      } catch (err) {
        toast.error("Failed to load compliance profiles.");
        setLoadingInitial(false);
      }
    }
    loadProfiles();
  }, []);

  // Load dashboard data when active profile changes
  useEffect(() => {
    if (!activeProfile) return;
    
    async function fetchDashboard() {
      try {
        const dashData = await mockComplianceService.getComplianceData(activeProfile.id);
        setDashboardData(dashData);
      } catch (err) {
        toast.error("Failed to load compliance dashboard data.");
      } finally {
        setLoadingInitial(false);
      }
    }
    fetchDashboard();
  }, [activeProfile]);

  const handleApplyAction = async (actionId) => {
    setLoadingAction(actionId);
    
    // Simulate AI processing delay
    setTimeout(() => {
      setDashboardData(prev => {
        const newData = { ...prev };
        
        // Remove the applied recommendation
        if (newData.copilot && newData.copilot.recommendations) {
          newData.copilot.recommendations = newData.copilot.recommendations.filter(r => r.id !== actionId);
          
          if (actionId === 'rec_1') {
            // Fix Color Contrast issue
            newData.overallScore += 5;
            newData.kpis.accessibility.score += 5;
            const a11yIssue = newData.accessibility.find(a => a.id === 'contrast');
            if (a11yIssue) {
              a11yIssue.status = 'Pass';
              a11yIssue.explanation = 'Color contrast automatically fixed to pass WCAG AA.';
              a11yIssue.suggestion = null;
            }
            newData.copilot.confidenceScore += 4;
            const issue = newData.issues.find(i => i.id === 'iss_1');
            if (issue) {
              issue.status = 'Resolved';
              issue.resolved = true;
            }
            // If critical issue resolved, update counts
            if (newData.copilot.criticalIssues > 0) {
              newData.copilot.criticalIssues -= 1;
            }
            if (newData.timeline && newData.timeline[2]) {
              newData.timeline[2].status = 'completed';
            }
          } else if (actionId === 'rec_2') {
            // Update CTA button
            newData.overallScore += 2;
            newData.kpis.accessibility.score += 2;
            const a11yIssue = newData.accessibility.find(a => a.id === 'buttons');
            if (a11yIssue) {
              a11yIssue.status = 'Pass';
              a11yIssue.explanation = 'CTA button rewritten to be descriptive.';
              a11yIssue.suggestion = null;
            }
            newData.copilot.warnings -= 1;
            newData.copilot.confidenceScore += 2;
            const issue = newData.issues.find(i => i.id === 'iss_2');
            if (issue) {
              issue.status = 'Resolved';
              issue.resolved = true;
            }
          }
        }
        
        if (newData.copilot.criticalIssues === 0 && newData.timeline && newData.timeline[5]) {
          newData.timeline[5].status = 'completed';
          newData.readiness = 'Ready to Send';
          newData.riskLevel = 'Low';
        }

        return newData;
      });
      
      setLoadingAction(false);
      toast.success("AI policy intelligence successfully applied!");
    }, 1200);
  };

  if (loadingInitial) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', border: '4px solid var(--border-color)', borderTopColor: 'var(--primary-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>Loading Compliance Intelligence...</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Analyzing organizational policies and standards...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden', background: 'var(--background-color)' }}>
      
      {/* LEFT PANEL */}
      <div style={{ width: '300px', borderRight: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '20px', overflowY: 'auto' }}>
        <ComplianceExplorerPanel 
          profiles={profiles}
          activeProfile={activeProfile}
          setActiveProfile={setActiveProfile}
        />
      </div>

      {/* CENTER PANEL */}
      <div style={{ flex: 1, padding: '32px 40px', overflowY: 'auto', position: 'relative' }}>
        {!activeProfile ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
              <ShieldCheck size={40} color="var(--primary-color)" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Select a Compliance Profile</h2>
            <p style={{ maxWidth: '400px', lineHeight: 1.6 }}>Choose an organizational profile from the left panel to scan your campaigns against specific regional and industry regulations.</p>
          </div>
        ) : (
          <ComplianceDashboard 
            data={dashboardData}
          />
        )}
      </div>

      {/* RIGHT PANEL */}
      <div style={{ width: '340px', borderLeft: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '20px', overflowY: 'auto' }}>
        <AIComplianceCopilot 
          copilotData={dashboardData?.copilot}
          onApplyAction={handleApplyAction}
          loadingAction={loadingAction}
        />
      </div>

    </div>
  );
}
