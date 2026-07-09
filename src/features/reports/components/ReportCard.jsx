import React from 'react';
import { FileBarChart, MoreVertical, Star, Download, Clock } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';

export default function ReportCard({ report, onToggleFavorite, onDelete }) {
  return (
    <Card style={{ display: 'flex', flexDirection: 'column', transition: 'box-shadow 0.2s' }} className="hover:shadow-md">
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <div style={{ width: 40, height: 40, borderRadius: '8px', backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileBarChart size={20} />
          </div>
          <div>
            <h4 style={{ margin: '0 0 4px', fontSize: '1rem', color: 'var(--text-primary)' }}>{report.name}</h4>
            <Badge variant="neutral">{report.category}</Badge>
          </div>
        </div>
        
        <button 
          onClick={() => onToggleFavorite(report.id)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: report.isFavorite ? '#f59e0b' : 'var(--text-muted)' }}
        >
          <Star size={18} fill={report.isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      
      <div style={{ padding: 'var(--space-16) var(--space-20)', backgroundColor: 'var(--bg-main)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 'var(--space-8)', fontSize: '0.875rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span className="text-muted">Author</span>
          <span style={{ fontWeight: 500 }}>{report.author}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span className="text-muted">Generated</span>
          <span>{new Date(report.createdAt).toLocaleDateString()}</span>
        </div>
        {report.isScheduled && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-primary)', marginTop: '4px' }}>
            <Clock size={14} />
            <span>Scheduled Export</span>
          </div>
        )}
      </div>

      <div style={{ padding: 'var(--space-12) var(--space-20)', borderTop: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 }}>
          <Download size={16} /> Export
        </button>
        <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <MoreVertical size={16} />
        </button>
      </div>
    </Card>
  );
}
