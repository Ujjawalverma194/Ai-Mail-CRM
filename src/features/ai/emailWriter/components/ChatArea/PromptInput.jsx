import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Paperclip, X, FileText, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';

export default function PromptInput({ onSend, loading, onClear }) {
  const [prompt, setPrompt] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);

  const quickPrompts = [
    'Welcome Email',
    'Follow-up Email',
    'Product Launch',
    'Abandoned Cart'
  ];

  useEffect(() => {
    // Initialize Speech Recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        
        recognition.onresult = (event) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              currentTranscript += event.results[i][0].transcript;
            }
          }
          if (currentTranscript) {
            setPrompt(prev => prev + (prev.endsWith(' ') ? '' : ' ') + currentTranscript);
          }
        };

        recognition.onerror = (event) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
          if (event.error !== 'no-speech') {
            toast.error('Voice input failed: ' + event.error);
          }
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const handleSend = () => {
    if (!prompt.trim() && attachments.length === 0) {
      toast.error('Please enter a prompt or attach a file.');
      return;
    }
    if (loading) return;
    
    // In a real app we'd pass attachments to onSend as well
    onSend(prompt);
    setPrompt('');
    setAttachments([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isListening) {
      toggleListening();
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickPrompt = (qp) => {
    const textToAdd = `Write a ${qp.toLowerCase()}...`;
    setPrompt(prev => prev + (prev.length > 0 && !prev.endsWith(' ') ? ' ' : '') + textToAdd);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error('Speech recognition is not supported in this browser.');
      return;
    }
    
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        toast.info('Listening... Press Esc to stop.');
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      const validFiles = [];
      
      newFiles.forEach(file => {
        if (file.size > 5 * 1024 * 1024) {
          toast.error(`File ${file.name} is too large (max 5MB)`);
          return;
        }
        validFiles.push({
          id: Date.now() + Math.random(),
          name: file.name,
          type: file.type
        });
      });

      if (validFiles.length > 0) {
        setAttachments(prev => [...prev, ...validFiles]);
        toast.success(`Attached ${validFiles.length} file(s)`);
      }
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = (id) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div style={{ padding: 'var(--space-20) var(--space-48)', borderTop: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)' }}>
      
      {/* Quick Prompts */}
      <div style={{ display: 'flex', gap: 'var(--space-8)', marginBottom: 'var(--space-12)', overflowX: 'auto', paddingBottom: '4px' }}>
        {quickPrompts.map(qp => (
          <button 
            key={qp}
            onClick={() => handleQuickPrompt(qp)}
            disabled={loading}
            style={{ 
              whiteSpace: 'nowrap',
              padding: '6px 12px', 
              fontSize: '0.75rem', 
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-divider)',
              borderRadius: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              color: 'var(--text-secondary)'
            }}
          >
            {qp}
          </button>
        ))}
      </div>

      <div style={{ 
        position: 'relative', 
        backgroundColor: 'var(--bg-surface)', 
        border: `1px solid ${isListening ? 'var(--color-primary)' : 'var(--border-divider)'}`, 
        borderRadius: 'var(--radius-cards)',
        boxShadow: isListening ? '0 0 0 2px rgba(79, 70, 229, 0.2)' : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
        transition: 'all var(--transition-fast)'
      }}>
        
        {/* Attachments Preview */}
        {attachments.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', padding: '12px 16px 0 16px', flexWrap: 'wrap' }}>
            {attachments.map(att => (
              <div key={att.id} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-main)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border-divider)', fontSize: '0.75rem' }}>
                {att.type.includes('image') ? <ImageIcon size={14} className="text-muted" /> : <FileText size={14} className="text-muted" />}
                <span style={{ maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{att.name}</span>
                <button onClick={() => removeAttachment(att.id)} style={{ background: 'none', border: 'none', padding: '0', cursor: 'pointer', display: 'flex' }}>
                  <X size={14} className="text-muted" />
                </button>
              </div>
            ))}
          </div>
        )}

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening..." : "Describe the email you want to write..."}
          style={{
            width: '100%',
            minHeight: '80px',
            maxHeight: '200px',
            border: 'none',
            outline: 'none',
            padding: 'var(--space-16) var(--space-48) var(--space-16) var(--space-16)',
            resize: 'none',
            backgroundColor: 'transparent',
            fontFamily: 'inherit',
            fontSize: '0.9375rem',
            lineHeight: '1.5'
          }}
        />
        
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          accept=".pdf,.docx,.txt,image/*" 
          multiple
          onChange={handleFileChange}
        />

        <div style={{ position: 'absolute', bottom: '12px', right: '12px', display: 'flex', gap: 'var(--space-8)' }}>
          <button onClick={() => fileInputRef.current?.click()} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}>
            <Paperclip size={18} />
          </button>
          <button 
            onClick={toggleListening} 
            style={{ 
              background: isListening ? 'rgba(239, 68, 68, 0.1)' : 'none', 
              border: 'none', 
              color: isListening ? 'var(--color-danger)' : 'var(--text-muted)', 
              cursor: 'pointer', 
              padding: '4px',
              borderRadius: '4px'
            }}
          >
            <Mic size={18} className={isListening ? 'anim-pulse' : ''} />
          </button>
          <button 
            onClick={handleSend}
            disabled={(!prompt.trim() && attachments.length === 0) || loading}
            style={{ 
              background: (!prompt.trim() && attachments.length === 0 || loading) ? 'var(--bg-main)' : 'var(--color-primary)', 
              border: 'none', 
              color: (!prompt.trim() && attachments.length === 0 || loading) ? 'var(--text-muted)' : '#fff', 
              cursor: (!prompt.trim() && attachments.length === 0 || loading) ? 'not-allowed' : 'pointer', 
              padding: '8px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: 'var(--space-8)' }}>
        <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
          Ctrl+Enter to send. AI can make mistakes. Consider verifying important information.
        </span>
      </div>

    </div>
  );
}
