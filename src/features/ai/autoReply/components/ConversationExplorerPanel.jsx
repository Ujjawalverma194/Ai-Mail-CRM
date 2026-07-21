import React, { useState } from 'react';
import Input from '../../../../components/ui/Input';
import { Search, MessageSquare, Star, Mail, Filter } from 'lucide-react';

export default function ConversationExplorerPanel({ conversations, selectedId, onSelect }) {
  const [search, setSearch] = useState('');

  if (!conversations) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const filtered = conversations.filter(c => 
    c.sender.toLowerCase().includes(search.toLowerCase()) || 
    c.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)', overflowX: 'hidden' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <MessageSquare size={20} color="var(--color-primary)" /> Auto Reply AI
        </h2>
        <Input 
          placeholder="Search conversations..." 
          icon={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
           <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '4px 8px', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}><Filter size={12}/> All</span>
           <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '4px 8px', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}><Star size={12}/> Starred</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <p>No conversations found.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {filtered.map((item) => (
              <div 
                key={item.id}
                onClick={() => onSelect(item.id)}
                style={{ 
                  padding: '16px', 
                  backgroundColor: selectedId === item.id ? 'var(--bg-main)' : 'transparent',
                  borderBottom: '1px solid var(--border-divider)', 
                  borderLeft: selectedId === item.id ? '3px solid var(--color-primary)' : '3px solid transparent',
                  cursor: 'pointer', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '6px',
                  transition: 'all 0.2s ease'
                }}
                className="hover:bg-main"
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {item.unread && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-primary)' }} />}
                    <span style={{ fontSize: '0.875rem', fontWeight: item.unread ? 700 : 600, color: 'var(--text-primary)' }}>{item.sender}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
                </div>
                
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.subject}
                </div>
                
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.preview}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', color: 'var(--text-secondary)' }}>
                    {item.category}
                  </span>
                  {item.priority === 'High' && (
                    <span style={{ fontSize: '0.65rem', fontWeight: 600, padding: '2px 6px', borderRadius: '4px', backgroundColor: 'rgba(239,68,68,0.1)', color: 'var(--color-danger)' }}>
                      High Priority
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
