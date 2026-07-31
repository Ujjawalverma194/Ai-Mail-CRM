import React, { useState } from 'react';
import { Search, Filter, Users, Target, Flame, Snowflake, Star, Building, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LeadExplorerPanel({ leadLists, leads, activeLeadId, setActiveLeadId }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSection, setExpandedSection] = useState('leads');

  const filteredLeads = leads ? leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.company.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Hot': return 'var(--danger-color)';
      case 'Warm': return 'var(--warning-color)';
      case 'Cold': return 'var(--info-color)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Hot': return <Flame size={14} color="var(--danger-color)" />;
      case 'Warm': return <Star size={14} color="var(--warning-color)" />;
      case 'Cold': return <Snowflake size={14} color="var(--info-color)" />;
      default: return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={20} style={{ color: 'var(--primary-color)' }} />
          Lead Explorer
        </h2>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search leads, companies..."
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
          Create List
        </button>
        <button style={{ flex: 1, padding: '6px', background: 'var(--surface-color)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <Filter size={14} /> Filter
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Saved Lead Lists Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('lists')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Users size={16} style={{ color: 'var(--text-secondary)' }} />
              Smart Lead Lists
            </div>
            {expandedSection === 'lists' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'lists' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {leadLists?.map(list => (
                    <div 
                      key={list.id}
                      style={{ padding: '8px 10px', fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderRadius: '4px' }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'var(--background-color)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <span>{list.name}</span>
                      <span style={{ fontSize: '0.75rem', background: 'var(--border-color)', padding: '2px 6px', borderRadius: '10px' }}>{list.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Top Leads List */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('leads')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Target size={16} style={{ color: 'var(--text-secondary)' }} />
              High Priority Leads
            </div>
            {expandedSection === 'leads' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'leads' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {filteredLeads.length > 0 ? filteredLeads.map(lead => (
                    <div 
                      key={lead.id}
                      onClick={() => setActiveLeadId(lead.id)}
                      style={{
                        padding: '10px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        background: activeLeadId === lead.id ? 'var(--primary-light)' : 'transparent',
                        border: `1px solid ${activeLeadId === lead.id ? 'var(--primary-color)' : 'transparent'}`,
                        transition: 'all 0.2s',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: activeLeadId === lead.id ? 'var(--primary-color)' : 'var(--text-primary)' }}>
                          {lead.name}
                        </span>
                        <span style={{ 
                          fontSize: '0.75rem', 
                          fontWeight: 700,
                          color: getStatusColor(lead.status)
                        }}>
                          {lead.score}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{lead.company}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          {getStatusIcon(lead.status)}
                          <span style={{ fontSize: '0.65rem', fontWeight: 600, color: getStatusColor(lead.status) }}>{lead.status}</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div style={{ padding: '12px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No leads found</div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Industries Filter Placeholder */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Building size={16} style={{ color: 'var(--text-secondary)' }} />
              Target Industries
            </div>
            <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>

      </div>
    </div>
  );
}
