import React, { useState } from 'react';
import Input from '../../../../components/ui/Input';
import { Search, ChevronDown, ChevronRight, Rocket, Calendar, Clock, Edit3, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CampaignSelectionPanel({ campaigns, selectedCampaignId, onSelectCampaign }) {
  const [search, setSearch] = useState('');
  const [expandedCategories, setExpandedCategories] = useState(['Draft', 'Scheduled']);

  if (!campaigns) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const toggleCategory = (category) => {
    setExpandedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Draft': return <Edit3 size={14} color="var(--color-warning)" />;
      case 'Scheduled': return <Calendar size={14} color="var(--color-primary)" />;
      default: return <Clock size={14} />;
    }
  };

  const categories = [
    { title: 'Draft', items: campaigns.filter(c => c.status === 'Draft') },
    { title: 'Scheduled', items: campaigns.filter(c => c.status === 'Scheduled') }
  ];

  const filteredCategories = categories.map(cat => ({
    ...cat,
    items: cat.items.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.items.length > 0);

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <Rocket size={20} color="var(--color-primary)" /> Optimizer
        </h2>
        <Input 
          placeholder="Search campaigns..." 
          icon={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto' }}>
        {filteredCategories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <p>No campaigns found.</p>
          </div>
        ) : (
          filteredCategories.map((cat, idx) => (
            <div key={idx} style={{ marginBottom: '16px' }}>
              <div 
                onClick={() => toggleCategory(cat.title)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', cursor: 'pointer', borderRadius: '6px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}
                className="hover:bg-main"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {cat.title}
                </div>
                {expandedCategories.includes(cat.title) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>

              <AnimatePresence>
                {expandedCategories.includes(cat.title) && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden', paddingLeft: '8px' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                      {cat.items.map((item) => (
                        <div 
                          key={item.id}
                          onClick={() => onSelectCampaign(item.id)}
                          style={{ 
                            padding: '10px 12px', 
                            backgroundColor: selectedCampaignId === item.id ? 'var(--bg-main)' : 'transparent',
                            borderRadius: '6px', 
                            border: selectedCampaignId === item.id ? '1px solid var(--color-primary)' : '1px solid var(--border-divider)', 
                            cursor: 'pointer', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '6px',
                            transition: 'all 0.2s ease'
                          }}
                          className="hover:shadow-sm hover:border-primary"
                        >
                          <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</span>
                            {getStatusIcon(item.status)}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.audience}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600, color: item.score > 75 ? 'var(--color-success)' : (item.score > 50 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
                              <BarChart2 size={12} /> {item.score}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
