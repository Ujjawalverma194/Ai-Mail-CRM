import React, { useState, useEffect } from 'react';
import { Search, Mail, Users, BarChart, Settings, FileText, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_RESULTS = [
  { id: '1', type: 'page', title: 'Dashboard', icon: BarChart, path: '/dashboard' },
  { id: '2', type: 'page', title: 'Contacts List', icon: Users, path: '/contacts' },
  { id: '3', type: 'page', title: 'Create Campaign', icon: Mail, path: '/campaigns/create' },
  { id: '4', type: 'page', title: 'Templates', icon: FileText, path: '/templates' },
  { id: '5', type: 'page', title: 'SMTP Settings', icon: Settings, path: '/smtp' }
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleOpen = () => setIsOpen(true);
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleOpen);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', handleOpen);
    };
  }, []);

  const filteredResults = MOCK_RESULTS.filter(r => r.title.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (path) => {
    setIsOpen(false);
    setQuery('');
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '10vh' }} onClick={() => setIsOpen(false)}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            style={{ width: '600px', backgroundColor: 'var(--bg-surface)', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', overflow: 'hidden' }} 
            onClick={e => e.stopPropagation()}
          >
            
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--border-divider)' }}>
              <Search size={20} color="var(--text-muted)" style={{ marginRight: '12px' }} />
              <input 
                autoFocus
                type="text" 
                placeholder="Search commands, pages, and actions..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', backgroundColor: 'transparent', fontSize: '1.125rem', color: 'var(--text-primary)' }}
              />
              <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={20}/></button>
            </div>

            <div style={{ maxHeight: '400px', overflowY: 'auto', padding: '12px' }}>
              {filteredResults.length === 0 ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>No results found for "{query}"</div>
              ) : (
                filteredResults.map(res => (
                  <div 
                    key={res.id} 
                    onClick={() => handleSelect(res.path)}
                    style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', cursor: 'pointer', borderRadius: '8px', transition: 'background-color 0.1s' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-main)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <res.icon size={18} color="var(--text-secondary)" style={{ marginRight: '16px' }} />
                    <span style={{ fontWeight: 500 }}>{res.title}</span>
                    <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{res.type}</span>
                  </div>
                ))
              )}
            </div>

            <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Search global actions</span>
              <span>Press <kbd style={{ padding: '2px 6px', backgroundColor: 'var(--bg-surface)', borderRadius: '4px', border: '1px solid var(--border-divider)' }}>esc</kbd> to close</span>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
