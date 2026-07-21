import React, { useState } from 'react';
import Card from '../../../../components/ui/Card';
import { User, ChevronLeft, ChevronRight, Monitor, Smartphone, Tablet, Edit2, Eye, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LiveEmailEditor({ 
  content, 
  setContent, 
  contacts, 
  selectedContactIndex, 
  setSelectedContactIndex 
}) {
  const [viewMode, setViewMode] = useState('split'); // 'edit', 'preview', 'split'
  const [device, setDevice] = useState('desktop');
  const [theme, setTheme] = useState('light');

  const contact = contacts[selectedContactIndex];

  const handlePrevContact = () => {
    setSelectedContactIndex(prev => (prev > 0 ? prev - 1 : contacts.length - 1));
  };

  const handleNextContact = () => {
    setSelectedContactIndex(prev => (prev < contacts.length - 1 ? prev + 1 : 0));
  };

  const renderPreview = () => {
    if (!contact) return content;
    
    // Replace variables and wrap them in a highlight span
    const parts = content.split(/(\{\{.*?\}\})/g);
    
    return parts.map((part, i) => {
      if (part.startsWith('{{') && part.endsWith('}}')) {
        const varName = part.slice(2, -2);
        const value = contact[varName];
        
        return (
          <span 
            key={i} 
            style={{ 
              backgroundColor: value ? 'rgba(59, 130, 246, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: value ? 'var(--color-primary)' : 'var(--color-danger)',
              padding: '2px 4px',
              borderRadius: '4px',
              fontWeight: 600,
              borderBottom: value ? '1px dashed var(--color-primary)' : '1px dashed var(--color-danger)'
            }}
            title={`Variable: ${varName}`}
          >
            {value || `[Missing: ${varName}]`}
          </span>
        );
      }
      // Handle newlines
      return <span key={i}>{part.split('\n').map((line, j, arr) => <React.Fragment key={j}>{line}{j < arr.length - 1 && <br />}</React.Fragment>)}</span>;
    });
  };

  return (
    <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', overflowY: 'auto', backgroundColor: 'var(--bg-main)' }}>
      
      {/* Bulk Preview Top Bar */}
      <Card style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>PREVIEWING AS:</span>
          {contact ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 600 }}>
                {contact.FirstName?.[0]}{contact.LastName?.[0]}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{contact.FirstName} {contact.LastName}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{contact.JobTitle} @ {contact.Company}</div>
              </div>
            </div>
          ) : (
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Loading contacts...</div>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={handlePrevContact} style={{ padding: '6px', borderRadius: '4px', border: '1px solid var(--border-divider)', background: 'var(--bg-surface)', cursor: 'pointer' }}><ChevronLeft size={16} /></button>
          <span style={{ fontSize: '0.875rem', width: '60px', textAlign: 'center' }}>{selectedContactIndex + 1} / {contacts.length}</span>
          <button onClick={handleNextContact} style={{ padding: '6px', borderRadius: '4px', border: '1px solid var(--border-divider)', background: 'var(--bg-surface)', cursor: 'pointer' }}><ChevronRight size={16} /></button>
        </div>
      </Card>

      {/* Editor & Preview Workspace */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        
        {/* Toolbars */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-surface)', padding: '4px', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
            <button onClick={() => setViewMode('edit')} style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', background: viewMode === 'edit' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 500 }}><Edit2 size={14} /> Edit</button>
            <button onClick={() => setViewMode('split')} style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', background: viewMode === 'split' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 500 }}>Split</button>
            <button onClick={() => setViewMode('preview')} style={{ padding: '6px 12px', borderRadius: '4px', border: 'none', background: viewMode === 'preview' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 500 }}><Eye size={14} /> Preview</button>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-surface)', padding: '4px', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
              <button onClick={() => setTheme('light')} style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: theme === 'light' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer' }}><Sun size={14} /></button>
              <button onClick={() => setTheme('dark')} style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: theme === 'dark' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer' }}><Moon size={14} /></button>
            </div>
            <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-surface)', padding: '4px', borderRadius: '6px', border: '1px solid var(--border-divider)' }}>
              <button onClick={() => setDevice('desktop')} style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: device === 'desktop' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer' }}><Monitor size={14} /></button>
              <button onClick={() => setDevice('tablet')} style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: device === 'tablet' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer' }}><Tablet size={14} /></button>
              <button onClick={() => setDevice('mobile')} style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: device === 'mobile' ? 'var(--bg-main)' : 'transparent', cursor: 'pointer' }}><Smartphone size={14} /></button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', gap: 'var(--space-16)' }}>
          {/* Editor Mode */}
          {(viewMode === 'edit' || viewMode === 'split') && (
            <Card style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '8px 16px', borderBottom: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>INLINE EDITOR</div>
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ flex: 1, padding: '16px', border: 'none', resize: 'none', width: '100%', height: '100%', outline: 'none', fontFamily: 'inherit', fontSize: '0.9375rem', lineHeight: 1.6, backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                placeholder="Write your email here using {{MergeTags}}..."
              />
            </Card>
          )}

          {/* Preview Mode */}
          {(viewMode === 'preview' || viewMode === 'split') && (
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', backgroundColor: 'var(--bg-main)', borderRadius: '8px', border: '1px solid var(--border-divider)', padding: '16px', overflowY: 'auto' }}>
              <motion.div 
                layout
                style={{ 
                  width: device === 'desktop' ? '100%' : (device === 'tablet' ? '70%' : '400px'),
                  maxWidth: '800px',
                  backgroundColor: theme === 'light' ? '#ffffff' : '#1e1e1e',
                  color: theme === 'light' ? '#333333' : '#f0f0f0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'background-color 0.3s, color 0.3s'
                }}
              >
                <div style={{ padding: '12px 20px', borderBottom: `1px solid ${theme === 'light' ? '#eaeaea' : '#333'}`, display: 'flex', gap: '16px', fontSize: '0.875rem' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                     <span style={{ color: theme === 'light' ? '#666' : '#999' }}>To:</span>
                     <span style={{ color: theme === 'light' ? '#666' : '#999' }}>Subject:</span>
                   </div>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                     <span style={{ fontWeight: 600 }}>{contact ? `${contact.FirstName} ${contact.LastName} <${contact.FirstName.toLowerCase()}@${contact.Company.replace(/\s+/g, '').toLowerCase()}.com>` : ''}</span>
                     <span style={{ fontWeight: 600 }}>Exclusive update for {contact?.Company}</span>
                   </div>
                </div>
                <div style={{ padding: '24px', fontSize: '1rem', lineHeight: 1.6, flex: 1, whiteSpace: 'pre-wrap' }}>
                  {renderPreview()}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
