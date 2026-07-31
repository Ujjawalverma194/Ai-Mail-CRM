import React, { useState, useEffect } from 'react';
import CopilotExplorerPanel from '../components/CopilotExplorerPanel';
import CopilotChatWorkspace from '../components/CopilotChatWorkspace';
import CopilotIntelligencePanel from '../components/CopilotIntelligencePanel';
import { mockCopilotService } from '../services/mockCopilotService';
import { toast } from 'react-toastify';

export default function EnterpriseCopilotWorkspace() {
  const [recentChats, setRecentChats] = useState(null);
  const [intelligence, setIntelligence] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  
  const [chatHistory, setChatHistory] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Load initial context data (chats and intelligence)
  useEffect(() => {
    async function loadData() {
      try {
        const [loadedChats, loadedIntell] = await Promise.all([
          mockCopilotService.getRecentChats(),
          mockCopilotService.getIntelligenceData()
        ]);
        setRecentChats(loadedChats);
        setIntelligence(loadedIntell);
      } catch (err) {
        toast.error("Failed to load Copilot data.");
      } finally {
        setLoadingInitial(false);
      }
    }
    loadData();
  }, []);

  const handleSendMessage = async (message) => {
    // 1. Add user message
    const newChat = [...chatHistory, { sender: 'user', text: message }];
    setChatHistory(newChat);
    setIsTyping(true);

    // 2. Fetch mock AI response
    try {
      const responseText = await mockCopilotService.getMockAIResponse(message);
      setChatHistory([...newChat, { sender: 'ai', text: responseText }]);
    } catch (err) {
      toast.error("Failed to get AI response.");
      setChatHistory([...newChat, { sender: 'ai', text: "I'm sorry, I encountered an error communicating with the CRM intelligence network." }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (loadingInitial) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', border: '4px solid var(--border-color)', borderTopColor: 'var(--primary-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>Initializing Enterprise Copilot...</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Aggregating cross-module intelligence...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden', background: 'var(--background-color)' }}>
      
      {/* LEFT PANEL */}
      <div style={{ width: '250px', borderRight: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '16px', overflowY: 'auto', flexShrink: 0 }}>
        <CopilotExplorerPanel 
          recentChats={recentChats}
        />
      </div>

      {/* CENTER PANEL */}
      <div style={{ flex: 1, overflowY: 'hidden', overflowX: 'hidden', minWidth: 0, position: 'relative' }}>
        <CopilotChatWorkspace 
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
          chatHistory={chatHistory}
        />
      </div>

      {/* RIGHT PANEL */}
      <div style={{ width: '260px', borderLeft: '1px solid var(--border-color)', background: 'var(--surface-color)', padding: '16px', overflowY: 'auto', flexShrink: 0 }}>
        <CopilotIntelligencePanel 
          intelligence={intelligence}
        />
      </div>

    </div>
  );
}
