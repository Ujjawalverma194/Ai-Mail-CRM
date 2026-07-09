import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Calendar, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

import { reportService } from '../services/reportService';
import { REPORT_CATEGORIES } from '../data/mockReports';
import ReportCard from '../components/ReportCard';

export default function ReportsDashboard() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const res = await reportService.getReports({ category, search });
      setReports(res.data);
    } catch (err) {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchReports();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchReports]);

  const handleToggleFavorite = async (id) => {
    try {
      await reportService.toggleFavorite(id);
      fetchReports();
    } catch (err) {
      toast.error('Failed to update favorite');
    }
  };

  const headerActions = (
    <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
      <Button variant="outline" iconLeft={<Calendar size={16} />} onClick={() => navigate('/reports/scheduled')}>
        Scheduled
      </Button>
      <Button variant="primary" iconLeft={<Plus size={16} />} onClick={() => navigate('/reports/build')}>
        Create Custom Report
      </Button>
    </div>
  );

  return (
    <PageWrapper
      title="Reports Dashboard"
      subtitle="View, generate, and schedule custom reports."
      actions={headerActions}
    >
      
      {/* Filters Toolbar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)', marginBottom: 'var(--space-24)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ width: '300px' }}>
            <Input 
              icon={<Search size={16} />}
              placeholder="Search reports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)', overflowX: 'auto', paddingBottom: '4px' }}>
          {REPORT_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                backgroundColor: category === cat ? 'var(--color-primary)' : 'var(--bg-surface)',
                border: '1px solid',
                borderColor: category === cat ? 'var(--color-primary)' : 'var(--border-divider)',
                color: category === cat ? 'white' : 'var(--text-secondary)',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-24)' }}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="skeleton" style={{ height: '220px', borderRadius: 'var(--radius-cards)' }} />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-48) 0', color: 'var(--text-muted)' }}>
          <FileText size={48} style={{ margin: '0 auto var(--space-16)', opacity: 0.2 }} />
          <h3>No reports found</h3>
          <p>Try adjusting your filters or build a new custom report.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-24)' }}>
          {reports.map(report => (
            <ReportCard 
              key={report.id} 
              report={report} 
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}

    </PageWrapper>
  );
}
