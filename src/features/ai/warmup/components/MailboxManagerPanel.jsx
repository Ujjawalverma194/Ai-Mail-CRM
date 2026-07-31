import React, { useState } from 'react';
import Input from '../../../../components/ui/Input';
import { Search, Flame, Server, AlertTriangle, CheckCircle, PauseCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MailboxManagerPanel({ mailboxes, selectedId, onSelect }) {
  const [search, setSearch] = useState('');

  if (!mailboxes) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const filtered = mailboxes.filter(m => 
    m.email.toLowerCase().includes(search.toLowerCase()) || 
    m.domain.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Warming': return <Flame size={14} color="var(--color-warning)" />;
      case 'Fully Warm': return <CheckCircle size={14} color="var(--color-success)" />;
      case 'Paused': return <PauseCircle size={14} color="var(--color-danger)" />;
      default: return <Server size={14} color="var(--text-muted)" />;
    }
  };

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)', overflowX: 'hidden' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <Flame size={20} color="var(--color-primary)" /> Warm-up Monitor
        </h2>
        <Input 
          placeholder="Search mailboxes..." 
          icon={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <div style={{ marginBottom: '16px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Connected Domains
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <p>No mailboxes found.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filtered.map((item) => (
              <div 
                key={item.id}
                onClick={() => onSelect(item.id)}
                style={{ 
                  padding: '12px 16px', 
                  backgroundColor: selectedId === item.id ? 'var(--bg-main)' : 'transparent',
                  borderRadius: '6px',
                  border: selectedId === item.id ? '1px solid var(--color-primary)' : '1px solid var(--border-divider)', 
                  cursor: 'pointer', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '8px',
                  transition: 'all 0.2s ease'
                }}
                className="hover:shadow-sm"
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>
                    {item.email}
                  </span>
                  <div style={{ position: 'relative', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="28" height="28" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="50" cy="50" r="45" fill="transparent" stroke="var(--border-divider)" strokeWidth="10" />
                      <circle 
                        cx="50" cy="50" r="45" fill="transparent" 
                        stroke={item.health > 80 ? 'var(--color-success)' : (item.health > 60 ? 'var(--color-warning)' : 'var(--color-danger)')} 
                        strokeWidth="10" 
                        strokeDasharray="283" 
                        strokeDashoffset={283 - (283 * item.health) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span style={{ position: 'absolute', fontSize: '0.6rem', fontWeight: 700 }}>{item.health}</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {getStatusIcon(item.status)} <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{item.status}</span>
                  </div>
                  <span>{item.provider}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
