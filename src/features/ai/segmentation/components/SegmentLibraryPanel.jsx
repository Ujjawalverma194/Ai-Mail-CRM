import React, { useState } from 'react';
import Input from '../../../../components/ui/Input';
import { Search, ChevronDown, ChevronRight, Bookmark, Sparkles, LayoutTemplate, PieChart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SegmentLibraryPanel({ library }) {
  const [search, setSearch] = useState('');
  const [expandedCategories, setExpandedCategories] = useState(['Saved Segments', 'Suggested by AI']);

  if (!library) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const toggleCategory = (category) => {
    setExpandedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const categories = [
    { title: 'Saved Segments', icon: <Bookmark size={16} />, items: library.saved },
    { title: 'Suggested by AI', icon: <Sparkles size={16} color="var(--color-primary)" />, items: library.suggested },
    { title: 'Templates', icon: <LayoutTemplate size={16} />, items: library.templates }
  ];

  const filteredCategories = categories.map(cat => ({
    ...cat,
    items: cat.items.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.items.length > 0);

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <PieChart size={20} color="var(--color-primary)" /> Segments
        </h2>
        <Input 
          placeholder="Search segments..." 
          icon={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto' }}>
        {filteredCategories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <p>No segments found.</p>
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
                  {cat.icon}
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
                      {cat.items.map((item, itemIdx) => (
                        <div 
                          key={itemIdx}
                          style={{ padding: '10px 12px', backgroundColor: 'var(--bg-main)', borderRadius: '6px', border: '1px solid var(--border-divider)', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '4px' }}
                          className="hover:shadow-sm"
                        >
                          <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</div>
                          {item.size && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.size.toLocaleString()} contacts</div>}
                          {item.description && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.description}</div>}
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
