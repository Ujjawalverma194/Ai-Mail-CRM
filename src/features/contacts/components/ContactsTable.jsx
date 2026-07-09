import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit2, Trash2, Mail, Tag } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import './ContactsTable.css';

export default function ContactsTable({ data, loading, selectedIds, onSelectionChange, onEdit, onDelete }) {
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
          className="contact-checkbox"
          checked={data.length > 0 && selectedIds.length === data.length}
          onChange={handleSelectAll}
        />
      ),
      cell: (row) => (
        <input 
          type="checkbox" 
          className="contact-checkbox"
          checked={selectedIds.includes(row.id)}
          onChange={() => handleSelectRow(row.id)}
        />
      )
    },
    {
      header: 'Name',
      cell: (row) => (
        <div className="contact-name-cell">
          <img src={row.avatar} alt={row.name} className="contact-avatar" />
          <div>
            <div className="contact-name">{row.name}</div>
            <div className="contact-email">{row.email}</div>
          </div>
        </div>
      )
    },
    { header: 'Company', accessorKey: 'company' },
    { 
      header: 'Status', 
      cell: (row) => {
        let color = 'default';
        if (row.status === 'Active') color = 'success';
        if (row.status === 'Bounced') color = 'danger';
        if (row.status === 'Unsubscribed') color = 'warning';
        return <Badge variant={color}>{row.status}</Badge>;
      }
    },
    { 
      header: 'Tags', 
      cell: (row) => (
        <div className="contact-tags">
          {row.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="contact-tag-chip">{tag}</span>
          ))}
          {row.tags.length > 2 && <span className="contact-tag-chip">+{row.tags.length - 2}</span>}
        </div>
      )
    },
    { header: 'Last Activity', accessorKey: 'lastActivity' },
    {
      header: '',
      cell: (row) => (
        <div className="contact-actions">
          <button className="action-btn" onClick={() => navigate('/contacts/' + row.id)} title="View Details">
            <Eye size={16} />
          </button>
          <button className="action-btn" onClick={() => onEdit(row)} title="Edit Contact">
            <Edit2 size={16} />
          </button>
          <button className="action-btn text-danger-hover" onClick={() => onDelete(row.id)} title="Delete Contact">
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return <DataTable columns={columns} data={data} loading={loading} />;
}
