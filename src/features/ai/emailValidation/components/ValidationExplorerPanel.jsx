import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, ShieldAlert, Folder, ShieldX, Ghost, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ValidationExplorerPanel({ jobs, contacts, activeContactId, setActiveContactId }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSection, setExpandedSection] = useState('contacts');

  const filteredContacts = contacts ? contacts.filter(c => 
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.domain.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Valid': return 'var(--success-color)';
      case 'Risky': return 'var(--warning-color)';
      case 'Invalid': return 'var(--danger-color)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Valid': return <ShieldCheck size={14} color="var(--success-color)" />;
      case 'Risky': return <ShieldAlert size={14} color="var(--warning-color)" />;
      case 'Invalid': return <ShieldX size={14} color="var(--danger-color)" />;
      default: return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={20} style={{ color: 'var(--primary-color)' }} />
          List Hygiene
        </h2>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search emails, domains..."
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

      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <button style={{ flex: 1, padding: '6px', background: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>
          Upload List
        </button>
        <button style={{ flex: 1, padding: '6px', background: 'var(--surface-color)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <Filter size={14} /> Filters
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Validation Jobs Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('jobs')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Folder size={16} style={{ color: 'var(--text-secondary)' }} />
              Validation Jobs
            </div>
            {expandedSection === 'jobs' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'jobs' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {jobs?.map(job => (
                    <div key={job.id} style={{ padding: '8px 10px', fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderRadius: '4px' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--background-color)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      <span>{job.name}</span>
                      <span style={{ fontSize: '0.75rem', background: 'var(--border-color)', padding: '2px 6px', borderRadius: '10px' }}>{job.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Contacts Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('contacts')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <ShieldCheck size={16} style={{ color: 'var(--text-secondary)' }} />
              Recent Validations
            </div>
            {expandedSection === 'contacts' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'contacts' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {filteredContacts.length > 0 ? filteredContacts.map(contact => (
                    <div 
                      key={contact.id}
                      onClick={() => setActiveContactId(contact.id)}
                      style={{
                        padding: '10px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        background: activeContactId === contact.id ? 'var(--primary-light)' : 'transparent',
                        border: `1px solid ${activeContactId === contact.id ? 'var(--primary-color)' : 'transparent'}`,
                        transition: 'all 0.2s',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: activeContactId === contact.id ? 'var(--primary-color)' : 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {contact.email}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                          {getStatusIcon(contact.status)}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {contact.isDisposable && <span style={{ fontSize: '0.65rem', background: 'var(--danger-light)', color: 'var(--danger-color)', padding: '2px 6px', borderRadius: '4px' }}><Ghost size={10} style={{ display: 'inline', marginRight: '2px' }}/> Disposable</span>}
                        {contact.isRole && <span style={{ fontSize: '0.65rem', background: 'var(--warning-light)', color: 'var(--warning-color)', padding: '2px 6px', borderRadius: '4px' }}><Users size={10} style={{ display: 'inline', marginRight: '2px' }}/> Role</span>}
                      </div>
                    </div>
                  )) : (
                    <div style={{ padding: '12px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No contacts found</div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Risk Categories Placeholder */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <ShieldAlert size={16} style={{ color: 'var(--text-secondary)' }} />
              Risk Categories
            </div>
            <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>

      </div>
    </div>
  );
}
