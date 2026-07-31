import React, { useState } from 'react';
import { Search, MessageSquare, Pin, Star, Folder, Tag, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CopilotExplorerPanel({ recentChats }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSection, setExpandedSection] = useState('recent');

  const filteredChats = recentChats ? recentChats.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const categories = [
    { name: 'Marketing', count: 12 },
    { name: 'Deliverability', count: 8 },
    { name: 'Infrastructure', count: 5 },
    { name: 'Compliance', count: 3 },
    { name: 'Sales', count: 15 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquare size={20} style={{ color: 'var(--primary-color)' }} />
          Chat Explorer
        </h2>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px 8px 36px',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              background: 'var(--surface-color)',
              color: 'var(--text-primary)',
              fontSize: '0.875rem'
            }}
          />
        </div>
      </div>

      <button style={{ width: '100%', padding: '10px', background: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '6px', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <Plus size={16} /> New Conversation
      </button>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Recent Chats Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('recent')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <MessageSquare size={16} style={{ color: 'var(--text-secondary)' }} />
              Recent Chats
            </div>
            {expandedSection === 'recent' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'recent' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {filteredChats.map(chat => (
                    <div key={chat.id} style={{ padding: '10px', borderRadius: '6px', cursor: 'pointer', transition: 'background 0.2s', display: 'flex', flexDirection: 'column', gap: '4px' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--background-color)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.title}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{chat.time}</span>
                    </div>
                  ))}
                  {filteredChats.length === 0 && (
                    <div style={{ padding: '12px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No chats found</div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pinned & Saved Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Pin size={16} style={{ color: 'var(--text-secondary)' }} />
              Pinned Contexts
            </div>
            <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>

        {/* Categories Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('categories')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Folder size={16} style={{ color: 'var(--text-secondary)' }} />
              Categories
            </div>
            {expandedSection === 'categories' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'categories' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {categories.map((cat, i) => (
                    <div key={i} style={{ padding: '8px 10px', fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderRadius: '4px' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--background-color)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Tag size={14} /> {cat.name}</span>
                      <span style={{ fontSize: '0.75rem', background: 'var(--border-color)', padding: '2px 6px', borderRadius: '10px' }}>{cat.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
