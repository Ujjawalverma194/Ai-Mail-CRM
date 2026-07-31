import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Paperclip, Mic, Loader2, Sparkles, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CopilotChatWorkspace({ onSendMessage, isTyping, chatHistory }) {
  const [inputMessage, setInputMessage] = useState('');
  const [showCommands, setShowCommands] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage);
      setInputMessage('');
      setShowCommands(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === '/') {
      setShowCommands(true);
    } else if (e.key === 'Escape') {
      setShowCommands(false);
    }
  };

  const handleCommandSelect = (cmd) => {
    setInputMessage(cmd);
    setShowCommands(false);
  };

  // Basic markdown parser for bold, lists, and blockquotes to render the mock data nicely
  const renderMarkdown = (text) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('### ')) {
        return <h3 key={i} style={{ fontSize: '1.125rem', fontWeight: 700, margin: '16px 0 8px 0', color: 'var(--text-primary)' }}>{line.replace('### ', '')}</h3>;
      } else if (line.startsWith('* ')) {
        const content = line.substring(2);
        const boldParsed = content.split(/(\*\*.*?\*\*)/).map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</strong>;
          }
          return part;
        });
        return <li key={i} style={{ margin: '4px 0 4px 16px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{boldParsed}</li>;
      } else if (line.match(/^\d+\.\s/)) {
        const content = line.replace(/^\d+\.\s/, '');
        const boldParsed = content.split(/(\*\*.*?\*\*)/).map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</strong>;
          }
          return part;
        });
        return <div key={i} style={{ margin: '8px 0 8px 16px', color: 'var(--text-secondary)', lineHeight: 1.6, display: 'flex', gap: '8px' }}>
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{line.match(/^\d+\./)[0]}</span> <span>{boldParsed}</span>
        </div>;
      } else if (line === '') {
        return <br key={i} />;
      } else {
        const boldParsed = line.split(/(\*\*.*?\*\*)/).map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</strong>;
          }
          // Parse inline code
          const codeParsed = part.split(/(\`.*?\`)/).map((subPart, k) => {
            if (subPart.startsWith('`') && subPart.endsWith('`')) {
              return <code key={k} style={{ background: 'var(--background-color)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.85em', color: 'var(--color-primary)' }}>{subPart.slice(1, -1)}</code>;
            }
            return subPart;
          });
          return codeParsed;
        });
        return <p key={i} style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{boldParsed}</p>;
      }
    });
  };

  const suggestions = [
    "Summarize campaign health",
    "Why are my emails bouncing?",
    "Which leads should sales contact today?",
    "Show compliance issues"
  ];

  const commands = [
    "/Open Spam Analyzer",
    "/Open Compliance",
    "/Open SMTP Monitor",
    "/Open Lead Scoring",
    "/Open Validation",
    "/Generate Executive Summary"
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Bot size={24} color="var(--color-primary)" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>Enterprise AI Copilot</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Central intelligence hub for your CRM.</p>
        </div>
      </div>

      {/* Chat History Area */}
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {chatHistory.length === 0 && !isTyping ? (
          <div style={{ margin: 'auto', textAlign: 'center', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <Sparkles size={40} color="var(--color-primary)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>How can I help you today?</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>I have access to all your AI modules including Lead Scoring, Deliverability, and Campaign Optimization. Ask me anything.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
              {suggestions.map((suggestion, i) => (
                <button 
                  key={i}
                  onClick={() => onSendMessage(suggestion)}
                  style={{ padding: '16px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', textAlign: 'left', cursor: 'pointer', transition: 'border-color 0.2s, box-shadow 0.2s', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500 }}
                  onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                  onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <AnimatePresence>
            {chatHistory.map((msg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', gap: '16px', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}
              >
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: msg.sender === 'user' ? 'var(--color-primary)' : 'var(--surface-color)', border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {msg.sender === 'user' ? <User size={18} color="white" /> : <Bot size={20} color="var(--color-primary)" />}
                </div>
                <div style={{ 
                  background: msg.sender === 'user' ? 'var(--color-primary-light)' : 'transparent',
                  padding: msg.sender === 'user' ? '12px 16px' : '0',
                  borderRadius: msg.sender === 'user' ? '12px 12px 0 12px' : '0',
                  color: msg.sender === 'user' ? 'var(--color-primary)' : 'var(--text-primary)',
                  maxWidth: '80%',
                  fontSize: '0.9375rem'
                }}>
                  {msg.sender === 'user' ? msg.text : renderMarkdown(msg.text)}
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--surface-color)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Bot size={20} color="var(--color-primary)" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0' }}>
                  <Loader2 size={20} className="spin" color="var(--text-secondary)" />
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Analyzing CRM Intelligence...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: '20px 24px', background: 'var(--surface-color)', borderTop: '1px solid var(--border-color)' }}>
        
        {/* Command Palette Overlay */}
        <AnimatePresence>
          {showCommands && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
              style={{ position: 'absolute', bottom: '100px', left: '24px', right: '24px', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', overflow: 'hidden', zIndex: 10 }}
            >
              <div style={{ padding: '8px 12px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Command size={14} /> Quick Commands
              </div>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {commands.map((cmd, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleCommandSelect(cmd)}
                    style={{ width: '100%', padding: '12px 16px', textAlign: 'left', border: 'none', background: 'transparent', color: 'var(--text-primary)', fontSize: '0.875rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                    onMouseOver={e => e.currentTarget.style.background = 'var(--background-color)'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Sparkles size={14} color="var(--color-primary)" /> {cmd}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', background: 'var(--background-color)', overflow: 'hidden', transition: 'border-color 0.2s', position: 'relative' }} className="copilot-input-container">
          <textarea
            value={inputMessage}
            onChange={(e) => {
              setInputMessage(e.target.value);
              if (e.target.value.endsWith('/')) setShowCommands(true);
              else if (showCommands && !e.target.value.includes('/')) setShowCommands(false);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Ask about campaigns, lead health, infrastructure, or type / for commands..."
            style={{ width: '100%', padding: '16px', border: 'none', background: 'transparent', resize: 'none', height: '60px', color: 'var(--text-primary)', fontSize: '0.9375rem', outline: 'none', fontFamily: 'inherit' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px 12px 16px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button title="Attach File" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Paperclip size={18} /></button>
              <button title="Voice Input" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Mic size={18} /></button>
            </div>
            <button 
              onClick={handleSend}
              disabled={!inputMessage.trim() || isTyping}
              style={{ background: inputMessage.trim() && !isTyping ? 'var(--color-primary)' : 'var(--border-color)', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.875rem', cursor: inputMessage.trim() && !isTyping ? 'pointer' : 'not-allowed', transition: 'background 0.2s' }}
            >
              <Send size={16} /> Send
            </button>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          AI Copilot can make mistakes. Verify critical CRM insights.
        </div>
      </div>
      
    </div>
  );
}
