import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Copy, Trash2, Eye, Archive } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import './CampaignsTable.css';

export default function CampaignsTable({ data, loading, selectedIds, onSelectionChange, onDuplicate, onArchive, onDelete }) {
  const navigate = useNavigate();

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      onSelectionChange(data.map(item => item.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectRow = (id) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter(item => item !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  const columns = [
    {
      header: (
        <input 
          type="checkbox" 
          className="campaign-checkbox"
          checked={data.length > 0 && selectedIds.length === data.length}
          onChange={handleSelectAll}
        />
      ),
      cell: (row) => (
        <input 
          type="checkbox" 
          className="campaign-checkbox"
          checked={selectedIds.includes(row.id)}
          onChange={() => handleSelectRow(row.id)}
        />
      )
    },
    {
      header: 'Campaign Name',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{row.name}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.id}</span>
        </div>
      )
    },
    { 
      header: 'Status', 
      cell: (row) => {
        let color = 'default';
        if (row.status === 'Completed') color = 'success';
        if (row.status === 'Running') color = 'info';
        if (row.status === 'Scheduled') color = 'primary';
        if (row.status === 'Draft') color = 'warning';
        if (row.status === 'Paused') color = 'danger';
        return <Badge variant={color}>{row.status}</Badge>;
      }
    },
    { header: 'Audience', accessorKey: 'audience' },
    { 
      header: 'Emails', 
      cell: (row) => row.emailsSent.toLocaleString()
    },
    { 
      header: 'Open Rate', 
      cell: (row) => row.openRate > 0 ? row.openRate + '%' : '-'
    },
    { 
      header: 'Click Rate', 
      cell: (row) => row.clickRate > 0 ? row.clickRate + '%' : '-'
    },
    { 
      header: 'Date', 
      cell: (row) => {
        const d = row.scheduledDate || row.createdAt;
        return new Date(d).toLocaleDateString();
      }
    },
    {
      header: '',
      cell: (row) => (
        <div className="campaign-actions">
          <button className="action-btn" onClick={() => navigate('/campaigns/' + row.id)} title="View Analytics">
            <Eye size={16} />
          </button>
          <button className="action-btn" onClick={() => navigate('/campaigns/create?edit=' + row.id)} title="Edit Campaign" disabled={row.status !== 'Draft'}>
            <Edit2 size={16} />
          </button>
          <button className="action-btn" onClick={() => onDuplicate(row.id)} title="Duplicate">
            <Copy size={16} />
          </button>
          <button className="action-btn" onClick={() => onArchive(row.id)} title="Archive">
            <Archive size={16} />
          </button>
          <button className="action-btn text-danger-hover" onClick={() => onDelete(row.id)} title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return <DataTable columns={columns} data={data} loading={loading} />;
}
