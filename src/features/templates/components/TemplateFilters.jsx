import React from 'react';
import { Search } from 'lucide-react';
import Input from '../../../components/ui/Input';
import { TEMPLATE_CATEGORIES, SORT_OPTIONS } from '../data/mockTemplates';
import './TemplateFilters.css';

export default function TemplateFilters({ 
  search, 
  onSearchChange, 
  category, 
  onCategoryChange,
  sortBy,
  onSortChange
}) {
  return (
    <div className="template-filters-container">
      <div className="template-filters-top">
        <div style={{ width: '100%', maxWidth: '300px' }}>
          <Input 
            icon={<Search size={16} />}
            placeholder="Search templates..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
          <span className="text-muted" style={{ fontSize: '0.875rem' }}>Sort by:</span>
          <select 
            value={sortBy} 
            onChange={(e) => onSortChange(e.target.value)}
            style={{ 
              padding: '8px 12px', 
              borderRadius: 'var(--radius-buttons)', 
              border: '1px solid var(--border-divider)',
              backgroundColor: 'var(--bg-surface)',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="CategoryScrollContainer">
        <div className="CategoriesRow">
          {TEMPLATE_CATEGORIES.map(cat => (
            <button
              key={cat}
              className={"category-pill " + (category === cat ? "active" : "")}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
