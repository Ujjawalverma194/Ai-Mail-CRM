import React from 'react';
import { Plus, MessageSquare, BookOpen, Star, FileText } from 'lucide-react';
import Button from '../../../../components/ui/Button';
import { mockHistory, mockDrafts, mockTemplates } from '../data/mockHistory';
import './AIEmailSidebar.css';

export default function AIEmailSidebar({ history = [], drafts = [], onNewEmail, onLoadChat }) {
  return (
    <div className="ai-sidebar">
      <div className="ai-sidebar-header">
        <Button variant="primary" iconLeft={<Plus size={16} />} style={{ width: '100%' }} onClick={onNewEmail}>
          New Email
        </Button>
      </div>
      
      <div className="ai-sidebar-content">
        
        <div className="ai-sidebar-section">
          <h4 className="ai-sidebar-title">Recent Chats</h4>
          {history.map(item => (
            <div key={item.id} className="ai-sidebar-item" onClick={() => onLoadChat(item)} style={{ cursor: 'pointer' }}>
              <MessageSquare size={14} className="text-muted" />
              <span className="truncate">{item.title}</span>
            </div>
          ))}
        </div>

        <div className="ai-sidebar-section">
          <h4 className="ai-sidebar-title">Saved Drafts</h4>
          {drafts.map(item => (
            <div key={item.id} className="ai-sidebar-item" onClick={() => onLoadChat(item)} style={{ cursor: 'pointer' }}>
              <FileText size={14} className="text-muted" />
              <span className="truncate">{item.title}</span>
            </div>
          ))}
        </div>

      </div>
      
      <div className="ai-sidebar-footer">
        <div className="ai-sidebar-item">
          <Star size={16} className="text-muted" />
          <span>Favorites</span>
        </div>
        <div className="ai-sidebar-item">
          <BookOpen size={16} className="text-muted" />
          <span>Prompt Library</span>
        </div>
      </div>
    </div>
  );
}
