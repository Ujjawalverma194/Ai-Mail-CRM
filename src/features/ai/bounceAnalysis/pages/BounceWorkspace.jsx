import React, { useState, useEffect } from 'react';
import BounceExplorerPanel from '../components/BounceExplorerPanel';
import BounceDashboard from '../components/BounceDashboard';
import AIBounceCopilot from '../components/AIBounceCopilot';
import { mockBounceService } from '../services/mockBounceService';
import { toast } from 'react-toastify';
import { ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BounceWorkspace() {
  const [filters, setFilters] = useState(null);
  const [activeFilter, setActiveFilter] = useState({ category: null });
  
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const filterData = await mockBounceService.getFilters();
        setFilters(filterData);
        const dashData = await mockBounceService.getAnalysis(activeFilter);
        setDashboardData(dashData);
      } catch (err) {
        toast.error("Failed to load bounce analytics.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []); // Only run once on mount

  useEffect(() => {
    async function reloadDashboard() {
      if (loadingInitial) return;
      try {
        const dashData = await mockBounceService.getAnalysis(activeFilter);
        setDashboardData(dashData);
      } catch (err) {
        toast.error("Failed to load deliverability data.");
      }
    }
    reloadDashboard();
  }, [activeFilter, loadingInitial]);

  const handleApplyAction = async (actionType) => {
    if (!dashboardData) return;
    setLoadingAction(true);
    try {
      const newData = await mockBounceService.applyAction(actionType, dashboardData);
      setDashboardData(newData);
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
          <ShieldAlert size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'nowrap', height: 'calc(100vh - 65px)', overflowX: 'hidden' }}>
      <BounceExplorerPanel 
        filters={filters} 
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      
      <BounceDashboard 
        data={dashboardData}
      />
      
      <AIBounceCopilot 
        data={dashboardData}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
