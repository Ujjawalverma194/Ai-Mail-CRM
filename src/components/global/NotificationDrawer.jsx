import React from 'react';
import { X, Bell, CheckCircle, ShieldAlert, Rocket } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

export default function NotificationDrawer() {
  const { notifications, isDrawerOpen, setIsDrawerOpen, markAllAsRead, markAsRead } = useNotifications();

  const getIcon = (type) => {
    switch(type) {
      case 'system': return <Bell size={16} color="var(--color-primary)" />;
      case 'campaign': return <Rocket size={16} color="var(--color-success)" />;
      case 'security': return <ShieldAlert size={16} color="var(--color-danger)" />;
      default: return <Bell size={16} color="var(--text-secondary)" />;
    }
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 999 }}
            onClick={() => setIsDrawerOpen(false)}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '400px', maxWidth: '100%', backgroundColor: 'var(--bg-surface)', borderLeft: '1px solid var(--border-divider)', boxShadow: 'var(--shadow-lg)', zIndex: 1000, display: 'flex', flexDirection: 'column' }}
          >
            
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Notifications
              </h3>
              <button onClick={() => setIsDrawerOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>

            <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-main)' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>You have {notifications.filter(n => !n.read).length} unread</span>
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>Mark all as read</Button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>You're all caught up!</div>
              ) : (
                notifications.map(n => (
                  <div 
                    key={n.id} 
                    onClick={() => markAsRead(n.id)}
                    style={{ 
                      padding: '16px 20px', 
                      borderBottom: '1px solid var(--border-divider)', 
                      backgroundColor: n.read ? 'transparent' : 'rgba(37, 99, 235, 0.05)',
                      cursor: 'pointer',
                      display: 'flex',
                      gap: '16px',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {getIcon(n.type)}
                    </div>
                    <div>
                      <p style={{ margin: '0 0 4px', fontWeight: n.read ? 400 : 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>{n.title}</p>
                      <p style={{ margin: '0 0 8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.time}</p>
                    </div>
                    {!n.read && (
                      <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--color-primary)', alignSelf: 'center' }} />
                    )}
                  </div>
                ))
              )}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
