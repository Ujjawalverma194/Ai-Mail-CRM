import React, { useState, useEffect } from 'react';
import SmtpExplorerPanel from '../components/SmtpExplorerPanel';
import SmtpDashboard from '../components/SmtpDashboard';
import AISmtpCopilot from '../components/AISmtpCopilot';
import { mockSmtpService } from '../services/mockSmtpService';
import { toast } from 'react-toastify';
import { Server } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SmtpWorkspace() {
  const [filters, setFilters] = useState(null);
  const [activeFilter, setActiveFilter] = useState({ provider: null });
  
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const filterData = await mockSmtpService.getInfrastructure();
        setFilters(filterData);
        const dashData = await mockSmtpService.getTelemetry(activeFilter);
        setDashboardData(dashData);
      } catch (err) {
        toast.error("Failed to load infrastructure telemetry.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function reloadDashboard() {
      if (loadingInitial) return;
      try {
        const dashData = await mockSmtpService.getTelemetry(activeFilter);
        setDashboardData(dashData);
      } catch (err) {
        toast.error("Failed to load telemetry data.");
      }
    }
    reloadDashboard();
  }, [activeFilter, loadingInitial]);

  const handleApplyAction = async (actionType) => {
    if (!dashboardData) return;
    setLoadingAction(true);
    try {
      const newData = await mockSmtpService.applyAction(actionType, dashboardData);
      setDashboardData(newData);
      toast.success("AI Recommendation applied successfully! Infrastructure stabilized.");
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
          <Server size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'nowrap', height: 'calc(100vh - 65px)', overflowX: 'hidden' }}>
      <SmtpExplorerPanel 
        filters={filters} 
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      
      <SmtpDashboard 
        data={dashboardData}
      />
      
      <AISmtpCopilot 
        data={dashboardData}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
