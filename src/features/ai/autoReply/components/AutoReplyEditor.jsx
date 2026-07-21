import React, { useState, useEffect } from 'react';
import Card from '../../../../components/ui/Card';
import { MessageSquare, Sparkles, Send, Paperclip, Type, Image as ImageIcon, Link, X, ChevronDown, ChevronUp, Monitor, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AutoReplyEditor({ data, currentReply, setCurrentReply, activeVariant, setActiveVariant }) {
  const [threadExpanded, setThreadExpanded] = useState(true);
  const [previewMode, setPreviewMode] = useState('desktop');

  useEffect(() => {
    if (data && data.variants && data.variants[activeVariant]) {
      setCurrentReply(data.variants[activeVariant]);
    }
  }, [activeVariant, data, setCurrentReply]);

  if (!data) {
    return (
      <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-main)', overflowX: 'hidden', minWidth: 0 }}>
        <Card style={{ padding: '48px', textAlign: 'center', maxWidth: '400px' }}>
          <MessageSquare size={48} color="var(--color-primary)" style={{ opacity: 0.5, marginBottom: '16px' }} />
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: 'var(--text-primary)' }}>Auto Reply Composer</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Select a conversation from the left panel to generate an intelligent reply.</p>
        </Card>
      </div>
    );
  }

  const { thread, variants } = data;

  return (
    <div style={{ flex: 2, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)', overflowX: 'hidden', minWidth: 0 }}>
      
      {/* Thread Viewer (Top Half) */}
      <div style={{ borderBottom: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', maxHeight: threadExpanded ? '40vh' : 'auto', transition: 'max-height 0.3s ease' }}>
        <div 
          onClick={() => setThreadExpanded(!threadExpanded)}
          style={{ padding: '12px 24px', backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
          className="hover:bg-main"
        >
          <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>Original Message</span>
          {threadExpanded ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
        </div>
        
        <AnimatePresence>
          {threadExpanded && (
            <motion.div 
              initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
              style={{ overflowY: 'auto', padding: '24px', backgroundColor: 'var(--bg-main)', flex: 1 }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {thread.map((msg) => (
                  <Card key={msg.id} style={{ padding: '16px', backgroundColor: 'var(--bg-surface)', borderLeft: '3px solid var(--border-divider)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem' }}>{msg.sender}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{msg.time}</span>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                      {msg.content}
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Reply Composer (Bottom Half) */}
      <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} color="var(--color-primary)" /> AI Reply Variants
            </h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              {Object.keys(variants).map(v => (
                <button
                  key={v}
                  onClick={() => setActiveVariant(v)}
                  style={{
                    padding: '6px 16px',
                    borderRadius: '20px',
                    border: activeVariant === v ? '1px solid var(--color-primary)' : '1px solid var(--border-divider)',
                    backgroundColor: activeVariant === v ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg-surface)',
                    color: activeVariant === v ? 'var(--color-primary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.8125rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-surface)', padding: '4px', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
             <button onClick={() => setPreviewMode('desktop')} style={{ padding: '4px', background: previewMode === 'desktop' ? 'var(--bg-main)' : 'transparent', border: 'none', borderRadius: '4px', cursor: 'pointer', color: previewMode === 'desktop' ? 'var(--color-primary)' : 'var(--text-muted)' }}><Monitor size={16} /></button>
             <button onClick={() => setPreviewMode('mobile')} style={{ padding: '4px', background: previewMode === 'mobile' ? 'var(--bg-main)' : 'transparent', border: 'none', borderRadius: '4px', cursor: 'pointer', color: previewMode === 'mobile' ? 'var(--color-primary)' : 'var(--text-muted)' }}><Smartphone size={16} /></button>
          </div>
        </div>

        {/* Editor Area */}
        <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid var(--color-primary)', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.1), 0 2px 4px -1px rgba(59, 130, 246, 0.06)' }}>
          
          {/* Toolbar */}
          <div style={{ padding: '8px 16px', borderBottom: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-surface)', display: 'flex', gap: '12px' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><Type size={16} /></button>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><Link size={16} /></button>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><ImageIcon size={16} /></button>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><Paperclip size={16} /></button>
          </div>

          {/* Text Area */}
          <div style={{ flex: 1, backgroundColor: 'var(--bg-main)', padding: '24px', display: 'flex', justifyContent: previewMode === 'mobile' ? 'center' : 'stretch' }}>
             <textarea
               value={currentReply}
               onChange={(e) => setCurrentReply(e.target.value)}
               style={{
                 width: previewMode === 'mobile' ? '320px' : '100%',
                 height: '100%',
                 resize: 'none',
                 border: previewMode === 'mobile' ? '1px solid var(--border-divider)' : 'none',
                 borderRadius: previewMode === 'mobile' ? '12px' : '0',
                 backgroundColor: 'transparent',
                 fontSize: '0.9375rem',
                 color: 'var(--text-primary)',
                 lineHeight: 1.6,
                 outline: 'none',
                 padding: previewMode === 'mobile' ? '16px' : '0'
               }}
             />
          </div>

          {/* Footer Actions */}
          <div style={{ padding: '16px', borderTop: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-surface)', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button style={{ padding: '8px 16px', backgroundColor: 'transparent', border: '1px solid var(--border-divider)', borderRadius: '6px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}>
              Save Draft
            </button>
            <button style={{ padding: '8px 24px', backgroundColor: 'var(--color-primary)', border: 'none', borderRadius: '6px', color: '#fff', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} className="hover:shadow-md">
              <Send size={16} /> Send Reply
            </button>
          </div>

        </Card>

      </div>

    </div>
  );
}
