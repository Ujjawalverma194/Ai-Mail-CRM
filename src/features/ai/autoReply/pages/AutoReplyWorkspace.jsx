import React, { useState, useEffect } from 'react';
import ConversationExplorerPanel from '../components/ConversationExplorerPanel';
import AutoReplyEditor from '../components/AutoReplyEditor';
import AIReplyCopilot from '../components/AIReplyCopilot';
import { mockAutoReplyService } from '../services/mockAutoReplyService';
import { toast } from 'react-toastify';
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AutoReplyWorkspace() {
  const [conversations, setConversations] = useState(null);
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  
  const [threadData, setThreadData] = useState(null);
  const [currentReply, setCurrentReply] = useState('');
  const [activeVariant, setActiveVariant] = useState('Professional');
  
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const convos = await mockAutoReplyService.getConversations();
        setConversations(convos);
      } catch (err) {
        toast.error("Failed to load conversations.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function loadThread() {
      if (!selectedThreadId) {
        setThreadData(null);
        setCurrentReply('');
        return;
      }
      
      setThreadData(null);
      try {
        const data = await mockAutoReplyService.getThreadContext(selectedThreadId);
        setThreadData(data);
        setActiveVariant('Professional');
        setCurrentReply(data.variants['Professional']);
      } catch (err) {
        toast.error("Failed to load thread context.");
      }
    }
    loadThread();
  }, [selectedThreadId]);

  const handleApplyAction = async (actionType) => {
    if (!threadData || !currentReply) return;
    setLoadingAction(true);
    try {
      const newReply = await mockAutoReplyService.applyAction(actionType, currentReply);
      setCurrentReply(newReply);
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
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
          <MessageSquare size={48} color="var(--color-primary)" opacity={0.5} />
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'nowrap', minHeight: 'calc(100vh - 65px)', overflowX: 'hidden' }}>
      <ConversationExplorerPanel 
        conversations={conversations} 
        selectedId={selectedThreadId}
        onSelect={setSelectedThreadId}
      />
      
      <AutoReplyEditor 
        data={threadData}
        currentReply={currentReply}
        setCurrentReply={setCurrentReply}
        activeVariant={activeVariant}
        setActiveVariant={setActiveVariant}
      />
      
      <AIReplyCopilot 
        data={threadData}
        onApplyAction={handleApplyAction}
        loadingAction={loadingAction}
      />
    </div>
  );
}
