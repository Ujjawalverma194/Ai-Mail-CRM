import React, { useState } from 'react';
import Card from '../../../../components/ui/Card';
import Input from '../../../../components/ui/Input';
import { Search, ChevronDown, ChevronRight, Copy, Database, Layers, User, Building, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PersonalizationAssetsPanel({ variables }) {
  const [search, setSearch] = useState('');
  const [expandedCategories, setExpandedCategories] = useState(['Contact Fields', 'Company Fields']);

  const toggleCategory = (category) => {
    setExpandedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const getCategoryIcon = (category) => {
    if (category.includes('Contact')) return <User size={16} />;
    if (category.includes('Company')) return <Building size={16} />;
    return <Code size={16} />;
  };

  const filteredVariables = variables.map(cat => ({
    ...cat,
    items: cat.items.filter(item => item.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.items.length > 0);

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <Database size={20} color="var(--color-primary)" /> Data Assets
        </h2>
        <Input 
          placeholder="Search variables..." 
          icon={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto' }}>
        {filteredVariables.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <Layers size={32} style={{ opacity: 0.5, marginBottom: '8px' }} />
            <p>No variables found.</p>
          </div>
        ) : (
          filteredVariables.map((cat, idx) => (
            <div key={idx} style={{ marginBottom: '16px' }}>
              <div 
                onClick={() => toggleCategory(cat.category)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', cursor: 'pointer', borderRadius: '6px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}
                className="hover:bg-main"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {getCategoryIcon(cat.category)}
                  {cat.category}
                </div>
                {expandedCategories.includes(cat.category) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>

              <AnimatePresence>
                {expandedCategories.includes(cat.category) && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden', paddingLeft: '8px' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '8px' }}>
                      {cat.items.map((item, itemIdx) => (
                        <div 
                          key={itemIdx}
                          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 12px', backgroundColor: 'var(--bg-main)', borderRadius: '6px', border: '1px solid var(--border-divider)', fontSize: '0.8125rem', color: 'var(--color-primary)', fontFamily: 'monospace', cursor: 'pointer' }}
                          className="hover:shadow-sm"
                          onClick={() => navigator.clipboard.writeText(item)}
                          title="Click to copy"
                        >
                          {item}
                          <Copy size={12} color="var(--text-muted)" />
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
