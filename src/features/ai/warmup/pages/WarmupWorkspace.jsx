import React, { useState, useEffect } from 'react';
import MailboxManagerPanel from '../components/MailboxManagerPanel';
import WarmupDashboard from '../components/WarmupDashboard';
import AIReputationCopilot from '../components/AIReputationCopilot';
import { mockWarmupService } from '../services/mockWarmupService';
import { toast } from 'react-toastify';
import { Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WarmupWorkspace() {
  const [mailboxes, setMailboxes] = useState(null);
  const [selectedMailboxId, setSelectedMailboxId] = useState(null);
  
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const data = await mockWarmupService.getMailboxes();
        setMailboxes(data);
      } catch (err) {
        toast.error("Failed to load mailboxes.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function loadDashboard() {
      if (!selectedMailboxId) {
        setDashboardData(null);
        return;
      }
      
      setDashboardData(null);
      try {
        const data = await mockWarmupService.getMailboxDetails(selectedMailboxId);
        setDashboardData(data);
      } catch (err) {
        toast.error("Failed to load deliverability data.");
      }
    }
    loadDashboard();
  }, [selectedMailboxId]);

  const handleApplyAction = async (actionType) => {
    if (!dashboardData) return;
    setLoadingAction(true);
    try {
      const newData = await mockWarmupService.applyAction(actionType, dashboardData);
      setDashboardData(newData);
      
      // Also update the health score in the left panel list if it changed
      setMailboxes(prev => prev.map(m => 
        m.id === selectedMailboxId 
          ? { ...m, health: newData.overview.healthScore, status: newData.overview.healthScore > 85 ? 'Fully Warm' : 'Warming' } 
          : m
      ));
      
      toast.success("AI Recommendation applied successfully!");
    } catch (err) {
      toast.error("Failed to apply AI action.");
    } finally {
      setLoadingAction(false);
    }
  };

  if (loadingInitial) {
    return (
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 65px)', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
          <Flame size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'nowrap', height: 'calc(100vh - 65px)', overflowX: 'hidden' }}>
      <MailboxManagerPanel 
        mailboxes={mailboxes} 
        selectedId={selectedMailboxId}
        onSelect={setSelectedMailboxId}
      />
      
      <WarmupDashboard 
        data={dashboardData}
      />
      
      <AIReputationCopilot 
        data={dashboardData}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
