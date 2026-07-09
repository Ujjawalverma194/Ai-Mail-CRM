import React from 'react';
import { Bell, CheckCircle, AlertCircle, Info, Mail, AlertTriangle } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import './NotificationsPage.css';

// Mock Data
const NOTIFICATIONS = [
  { id: 1, type: 'success', title: 'Campaign Sent', message: 'Your "Summer Sale 2026" campaign has finished sending to 14,020 contacts.', time: '10 minutes ago', read: false },
  { id: 2, type: 'warning', title: 'Deliverability Alert', message: 'Bounce rate for segment "Inactive Users" exceeded 5%. Consider cleaning this list.', time: '2 hours ago', read: false },
  { id: 3, type: 'info', title: 'Import Complete', message: 'Successfully imported 2,400 contacts from CSV.', time: '5 hours ago', read: true },
  { id: 4, type: 'error', title: 'SMTP Disconnected', message: 'Connection to SendGrid failed. System will automatically retry in 5 minutes.', time: '1 day ago', read: true },
  { id: 5, type: 'message', title: 'New Reply', message: 'John Doe replied to your automated welcome email.', time: '1 day ago', read: true }
];

export default function NotificationsPage() {
  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={20} className="text-success" />;
      case 'warning': return <AlertTriangle size={20} className="text-warning" />;
      case 'error': return <AlertCircle size={20} className="text-danger" />;
      case 'message': return <Mail size={20} className="text-primary" />;
      default: return <Info size={20} className="text-info" />;
    }
  };

  return (
    <PageWrapper
      title="Notifications"
      subtitle="Stay updated on your campaigns, imports, and system alerts."
    >
      <div className="notifications-container">
        <div className="notifications-header">
          <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>All Notifications</h3>
          <button className="mark-all-btn">Mark all as read</button>
        </div>
        
        <div className="notifications-list">
          {NOTIFICATIONS.map(note => (
            <div key={note.id} className={`notification-item ${!note.read ? 'unread' : ''}`}>
              <div className="notification-icon">
                {getIcon(note.type)}
              </div>
              <div className="notification-content">
                <h4 className="notification-title">{note.title}</h4>
                <p className="notification-message">{note.message}</p>
                <span className="notification-time">{note.time}</span>
              </div>
              {!note.read && <div className="unread-dot"></div>}
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
