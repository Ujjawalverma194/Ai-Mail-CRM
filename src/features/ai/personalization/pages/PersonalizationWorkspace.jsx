import React, { useState, useEffect } from 'react';
import PersonalizationAssetsPanel from '../components/PersonalizationAssetsPanel';
import LiveEmailEditor from '../components/LiveEmailEditor';
import AIIntelligencePanel from '../components/AIIntelligencePanel';
import { mockPersonalizationService } from '../services/mockPersonalizationService';
import { toast } from 'react-toastify';
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PersonalizationWorkspace() {
  const [contacts, setContacts] = useState([]);
  const [variables, setVariables] = useState([]);
  const [selectedContactIndex, setSelectedContactIndex] = useState(0);
  
  const [content, setContent] = useState(`Hi {{FirstName}},

I hope you're having a productive week at {{Company}}.
We specialize in helping leaders in the {{Industry}} sector optimize their deliverability. 

Since you are based in {{City}}, I'd love to connect next week to discuss how we can help your team.

Best,
Alex`);
  
  const [analysis, setAnalysis] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [contactsData, varsData] = await Promise.all([
          mockPersonalizationService.getContacts(),
          mockPersonalizationService.getVariables()
        ]);
        setContacts(contactsData);
        setVariables(varsData);
      } catch (err) {
        toast.error("Failed to load workspace data.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function analyze() {
      if (contacts.length === 0) return;
      const result = await mockPersonalizationService.analyzeEmail(content, contacts[selectedContactIndex]);
      setAnalysis(result);
    }
    
    // Debounce analysis slightly to avoid thrashing
    const timeout = setTimeout(analyze, 500);
    return () => clearTimeout(timeout);
  }, [content, contacts, selectedContactIndex]);

  const handleApplyAction = async (actionType) => {
    setLoadingAction(true);
    try {
      const newContent = await mockPersonalizationService.generateAIAction(actionType, content);
      setContent(newContent);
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
          <Mail size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 'calc(100vh - 65px)' }}>
      <PersonalizationAssetsPanel 
        variables={variables} 
      />
      
      <LiveEmailEditor 
        content={content}
        setContent={setContent}
        contacts={contacts}
        selectedContactIndex={selectedContactIndex}
        setSelectedContactIndex={setSelectedContactIndex}
      />
      
      <AIIntelligencePanel 
        analysis={analysis}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
