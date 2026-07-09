import React from 'react';
import { motion } from 'framer-motion';
import { Star, Copy, Edit2, LayoutTemplate, MoreVertical } from 'lucide-react';
import Badge from '../../../components/ui/Badge';
import './TemplateCard.css';

export default function TemplateCard({ template, onEdit, onDuplicate, onToggleFavorite }) {
  return (
    <motion.div 
      className="template-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <div className="template-card-preview">
        {/* Placeholder for real template thumbnail */}
        <div className="template-card-placeholder">
          <LayoutTemplate size={48} className="text-muted" style={{ opacity: 0.3 }} />
        </div>
        
        {/* Hover Overlay */}
        <div className="template-card-overlay">
          <button className="template-btn-primary" onClick={() => onEdit(template.id)}>
            Use Template
          </button>
          <div className="template-overlay-actions">
            <button className="template-icon-btn" onClick={() => onEdit(template.id)} title="Edit">
              <Edit2 size={16} />
            </button>
            <button className="template-icon-btn" onClick={() => onDuplicate(template.id)} title="Duplicate">
              <Copy size={16} />
            </button>
          </div>
        </div>

        {template.isFavorite && (
          <div className="template-favorite-badge">
            <Star size={16} fill="currentColor" />
          </div>
        )}
      </div>

      <div className="template-card-info">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-8)' }}>
          <h4 className="template-card-title truncate" title={template.name}>{template.name}</h4>
          <button 
            className={"template-star-btn " + (template.isFavorite ? 'active' : '')}
            onClick={() => onToggleFavorite(template.id)}
          >
            <Star size={16} fill={template.isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Badge variant="neutral">{template.category}</Badge>
          <span className="template-card-usage">{template.usageCount.toLocaleString()} uses</span>
        </div>
      </div>
    </motion.div>
  );
}
