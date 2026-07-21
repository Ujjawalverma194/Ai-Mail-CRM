import React, { useState, useEffect } from 'react';
import CampaignSelectionPanel from '../components/CampaignSelectionPanel';
import OptimizationDashboard from '../components/OptimizationDashboard';
import AICopilotPanel from '../components/AICopilotPanel';
import { mockOptimizationService } from '../services/mockOptimizationService';
import { toast } from 'react-toastify';
import { Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CampaignOptimizationWorkspace() {
  const [campaigns, setCampaigns] = useState(null);
  const [selectedCampaignId, setSelectedCampaignId] = useState(null);
  
  const [analysis, setAnalysis] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const camps = await mockOptimizationService.getCampaigns();
        setCampaigns(camps);
      } catch (err) {
        toast.error("Failed to load campaigns.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function analyze() {
      if (!selectedCampaignId) {
        setAnalysis(null);
        return;
      }
      // Simple loading state clearance for visual feedback
      setAnalysis(null);
      try {
        const result = await mockOptimizationService.analyzeCampaign(selectedCampaignId);
        setAnalysis(result);
      } catch (err) {
        toast.error("Failed to analyze campaign.");
      }
    }
    analyze();
  }, [selectedCampaignId]);

  const handleApplyAction = async (actionType) => {
    if (!analysis) return;
    setLoadingAction(true);
    try {
      const newAnalysis = await mockOptimizationService.applyAIAction(actionType, analysis);
      setAnalysis(newAnalysis);
      
      // Update the campaign list score to match the new overall score
      setCampaigns(prev => prev.map(c => c.id === selectedCampaignId ? { ...c, score: newAnalysis.overallScore } : c));
      
      toast.success("AI Action applied and campaign optimized!");
    } catch (err) {
      toast.error("Failed to apply AI action.");
    } finally {
      setLoadingAction(false);
    }
  };

  if (loadingInitial) {
    return (
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 65px)', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}>
          <Rocket size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 'calc(100vh - 65px)' }}>
      <CampaignSelectionPanel 
        campaigns={campaigns} 
        selectedCampaignId={selectedCampaignId}
        onSelectCampaign={setSelectedCampaignId}
      />
      
      <OptimizationDashboard 
        analysis={analysis}
      />
      
      <AICopilotPanel 
        analysis={analysis}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
