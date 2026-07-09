import React, { useState, useEffect, useCallback } from 'react';
import { Plus, LayoutTemplate } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';

import { templateService } from '../services/templateService';
import TemplateFilters from '../components/TemplateFilters';
import TemplateCard from '../components/TemplateCard';
import './TemplatesGallery.css';

export default function TemplatesGallery() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const fetchTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await templateService.getTemplates({ category, search, sortBy });
      setTemplates(res.data);
    } catch (err) {
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  }, [category, search, sortBy]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTemplates();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchTemplates]);

  const handleDuplicate = async (id) => {
    try {
      await templateService.duplicateTemplate(id);
      toast.success('Template duplicated');
      fetchTemplates();
    } catch (err) {
      toast.error('Duplicate failed');
    }
  };

  const handleToggleFavorite = async (id) => {
    try {
      await templateService.toggleFavorite(id);
      fetchTemplates();
    } catch (err) {
      toast.error('Failed to update favorite');
    }
  };

  const handleEdit = (id) => {
    navigate("/templates/" + id + "/edit");
  };

  return (
    <PageWrapper
      title="Email Templates"
      subtitle="Design, manage, and organize your email templates."
      actions={
        <Button variant="primary" iconLeft={<Plus size={16} />} onClick={() => navigate('/templates/create')}>
          Create Template
        </Button>
      }
    >
      <TemplateFilters 
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading ? (
        <div className="template-grid">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="skeleton" style={{ height: '280px', borderRadius: 'var(--radius-cards)' }} />
          ))}
        </div>
      ) : templates.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-48) 0', color: 'var(--text-muted)' }}>
          <LayoutTemplate size={48} style={{ margin: '0 auto var(--space-16)', opacity: 0.2 }} />
          <h3>No templates found</h3>
          <p>Try adjusting your filters or create a new template.</p>
        </div>
      ) : (
        <div className="template-grid">
          {templates.map(template => (
            <TemplateCard 
              key={template.id} 
              template={template} 
              onEdit={handleEdit}
              onDuplicate={handleDuplicate}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}

    </PageWrapper>
  );
}
