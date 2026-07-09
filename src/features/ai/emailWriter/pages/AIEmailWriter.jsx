import React, { useState } from 'react';
import AIEmailSidebar from '../components/AIEmailSidebar';
import AIPropertiesPanel from '../components/AIPropertiesPanel';
import ChatContainer from '../components/ChatArea/ChatContainer';
import PromptInput from '../components/ChatArea/PromptInput';
import { aiMockService } from '../services/aiMockService';
import { mockHistory, mockDrafts } from '../data/mockHistory';
import { toast } from 'react-toastify';
import Modal from '../../../../components/ui/Modal/Modal';
import Button from '../../../../components/ui/Button';
import Input from '../../../../components/ui/Input';
import { useNavigate } from 'react-router-dom';

export default function AIEmailWriter() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [properties, setProperties] = useState({ subject: '', previewText: '', wordCount: 0 });
  const [history, setHistory] = useState(mockHistory);
  const [drafts, setDrafts] = useState(mockDrafts);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [campaignData, setCampaignData] = useState({ name: 'New AI Campaign' });
  const navigate = useNavigate();

  const handleNewEmail = () => {
    setMessages([]);
    setProperties({ subject: '', previewText: '', wordCount: 0 });
    toast.success('Started a new email.');
  };

  const handleSaveDraft = () => {
    if (messages.length === 0) return;
    const title = properties.subject || 'Draft ' + new Date().toLocaleTimeString();
    const newDraft = { id: Date.now(), title, messages, properties };
    setDrafts(prev => [newDraft, ...prev]);
    toast.success('Saved to drafts.');
  };

  const handleLoadChat = (chat) => {
    setMessages([
      { id: 1, role: 'user', content: `Can you help me write an email for: ${chat.title}?` },
      { id: 2, role: 'ai', content: `Subject: ${chat.title}\n\nHi there,\n\nThis is a loaded mock message.` }
    ]);
    extractProperties(`Subject: ${chat.title}\n\nHi there,\n\nThis is a loaded mock message.`);
    toast.info(`Loaded: ${chat.title}`);
  };

  const handleCreateCampaign = () => {
    setIsModalOpen(true);
  };

  const submitCampaign = () => {
    setIsModalOpen(false);
    toast.success('Campaign created successfully.');
    navigate('/campaigns/create');
  };

  const handleSend = async (promptText) => {
    const userMsg = { id: Date.now(), role: 'user', content: promptText };
    setMessages(prev => [...prev, userMsg]);
    
    setLoading(true);

    try {
      const stream = await aiMockService.generateEmailStream(promptText);
      
      const aiMsgId = Date.now() + 1;
      let fullContent = "";
      
      setMessages(prev => [...prev, { id: aiMsgId, role: 'ai', content: '' }]);
      
      let isFirstChunk = true;

      for await (const chunk of stream) {
        if (isFirstChunk) {
          setLoading(false);
          isFirstChunk = false;
        }

        fullContent += chunk;
        
        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMsgId ? { ...msg, content: fullContent } : msg
          )
        );
      }

      extractProperties(fullContent);

    } catch (err) {
      console.error(err);
      setLoading(false);
      toast.error('Failed to generate response. Please try again.');
    }
  };

  const extractProperties = (text) => {
    let subject = '';
    let preview = '';
    
    const subjectMatch = text.match(/Subject:\s*(.*)/i);
    if (subjectMatch) subject = subjectMatch[1].replace(/\*\*/g, '').trim();

    const paragraphs = text.split('\n\n').filter(p => p.trim() && !p.toLowerCase().includes('subject:'));
    if (paragraphs.length > 0) {
      preview = paragraphs[0].replace(/Hi.*?,/g, '').replace(/Dear.*?,/g, '').trim();
      if (preview.length > 80) preview = preview.substring(0, 80) + '...';
    }

    const words = text.split(/\s+/).filter(w => w.length > 0).length;

    setProperties({ subject, previewText: preview, wordCount: words });
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 70px)', overflow: 'hidden' }}>
      
      <AIEmailSidebar 
        history={history} 
        drafts={drafts} 
        onNewEmail={handleNewEmail} 
        onLoadChat={handleLoadChat} 
      />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
        <ChatContainer messages={messages} loading={loading} />
        <PromptInput onSend={handleSend} loading={loading} onClear={() => setMessages([])} />
      </div>

      <AIPropertiesPanel 
        subject={properties.subject}
        previewText={properties.previewText}
        wordCount={properties.wordCount}
        onCreateCampaign={handleCreateCampaign}
        onSaveDraft={handleSaveDraft}
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Campaign">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
          <p className="text-muted" style={{ marginBottom: 'var(--space-8)' }}>
            Review your generated content before jumping into the Campaign Wizard.
          </p>
          <Input 
            label="Campaign Name" 
            value={campaignData.name} 
            onChange={(e) => setCampaignData({ ...campaignData, name: e.target.value })} 
          />
          <Input 
            label="Subject Line" 
            value={properties.subject} 
            readOnly 
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Preview Text</span>
            <textarea 
              readOnly 
              value={properties.previewText} 
              style={{ width: '100%', padding: '8px', border: '1px solid var(--border-divider)', borderRadius: '4px', minHeight: '60px', backgroundColor: 'var(--bg-main)' }} 
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-12)', marginTop: 'var(--space-16)' }}>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={submitCampaign}>Continue</Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
