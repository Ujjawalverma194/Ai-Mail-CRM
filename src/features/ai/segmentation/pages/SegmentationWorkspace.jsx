import React, { useState, useEffect } from 'react';
import SegmentLibraryPanel from '../components/SegmentLibraryPanel';
import VisualSegmentBuilder from '../components/VisualSegmentBuilder';
import AISegmentationIntelligence from '../components/AISegmentationIntelligence';
import { mockSegmentationService } from '../services/mockSegmentationService';
import { toast } from 'react-toastify';
import { PieChart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SegmentationWorkspace() {
  const [library, setLibrary] = useState(null);
  
  const [conditions, setConditions] = useState([
    { id: '1', field: 'Industry', operator: 'equals', value: 'Technology', logic: 'AND' },
    { id: '2', field: 'Lead Score', operator: 'greater_than', value: '80', logic: 'AND' }
  ]);
  
  const [analysis, setAnalysis] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const libData = await mockSegmentationService.getSegmentsLibrary();
        setLibrary(libData);
      } catch (err) {
        toast.error("Failed to load segmentation library.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function analyze() {
      const result = await mockSegmentationService.analyzeConditions(conditions);
      setAnalysis(result);
    }
    
    const timeout = setTimeout(analyze, 400);
    return () => clearTimeout(timeout);
  }, [conditions]);

  const handleApplyAction = async (actionType) => {
    setLoadingAction(true);
    try {
      const newConditions = await mockSegmentationService.applyAIAction(actionType, conditions);
      setConditions(newConditions);
      toast.success("AI Action applied successfully!");
    } catch (err) {
      toast.error("Failed to apply AI action.");
    } finally {
      setLoadingAction(false);
    }
  };

  if (loadingInitial) {
    return (
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 65px)', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
          <PieChart size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 'calc(100vh - 65px)' }}>
      <SegmentLibraryPanel 
        library={library} 
      />
      
      <VisualSegmentBuilder 
        conditions={conditions}
        setConditions={setConditions}
        analysis={analysis}
      />
      
      <AISegmentationIntelligence 
        analysis={analysis}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
