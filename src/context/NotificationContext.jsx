import React, { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

const MOCK_NOTIFICATIONS = [
  { id: '1', type: 'system', title: 'System Maintenance', message: 'Scheduled maintenance this Sunday at 2 AM EST.', read: false, time: '2 hrs ago' },
  { id: '2', type: 'campaign', title: 'Campaign Delivered', message: '"Q3 Newsletter" has finished sending to 15,200 contacts.', read: false, time: '4 hrs ago' },
  { id: '3', type: 'security', title: 'New Login', message: 'New login detected from IP 192.168.1.5', read: true, time: '1 day ago' },
  { id: '4', type: 'mention', title: 'Sarah mentioned you', message: '"Can you review this email template?"', read: true, time: '2 days ago' }
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <NotificationContext.Provider value={{ 
      notifications, 
      unreadCount, 
      isDrawerOpen, 
      setIsDrawerOpen,
      markAllAsRead,
      markAsRead
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);