import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Trash2, Search, Play, Pause, Edit2, Activity } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import { automationService } from '../services/automationService';

export default function AutomationsList() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);

  const fetchAutomations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await automationService.getAutomations({ search, status: statusFilter });
      setData(res.data);
    } catch (err) {
      toast.error('Failed to load automations');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchAutomations();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchAutomations]);

  const handleToggleStatus = async (id) => {
    try {
      await automationService.toggleStatus(id);
      fetchAutomations();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this automation?')) {
      try {
        await automationService.deleteAutomation(id);
        toast.success('Automation deleted');
        fetchAutomations();
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  const columns = [
    { 
      key: 'name', 
      label: 'Automation Name',
      render: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{row.name}</span>
          <span className="text-muted" style={{ fontSize: '0.75rem' }}>Trigger: {row.trigger}</span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'Active' ? 'success' : row.status === 'Paused' ? 'warning' : 'neutral'}>
          {row.status}
        </Badge>
      )
    },
    {
      key: 'enrolledContacts',
      label: 'Contacts',
      render: (row) => row.enrolledContacts.toLocaleString()
    },
    {
      key: 'totalRuns',
      label: 'Runs',
      render: (row) => row.totalRuns.toLocaleString()
    },
    {
      key: 'updatedAt',
      label: 'Last Updated',
      render: (row) => new Date(row.updatedAt).toLocaleDateString()
    },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <div style={{ display: 'flex', gap: 'var(--space-8)', justifyContent: 'flex-end' }}>
          <button 
            title={row.status === 'Active' ? 'Pause' : 'Activate'}
            onClick={() => handleToggleStatus(row.id)}
            style={{ background: 'none', border: 'none', color: row.status === 'Active' ? 'var(--color-warning)' : 'var(--color-success)', cursor: 'pointer', padding: '4px' }}
          >
            {row.status === 'Active' ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button title="Edit Workflow" onClick={() => navigate('/automations/' + row.id + '/edit')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}>
            <Edit2 size={16} />
          </button>
          <button title="Analytics" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}>
            <Activity size={16} />
          </button>
          <button title="Delete" onClick={() => handleDelete(row.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', padding: '4px' }}>
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <PageWrapper 
      title="Automations" 
      subtitle="Build multi-step workflows to automate your marketing."
      actions={
        <Button variant="primary" iconLeft={<Plus size={16} />} onClick={() => navigate('/automations/templates')}>
          Create Automation
        </Button>
      }
    >
      <Card style={{ padding: 'var(--space-20)' }}>
        
        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-20)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
            <div style={{ width: '300px' }}>
              <Input 
                icon={<Search size={16} />} 
                placeholder="Search automations..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div style={{ display: 'flex', backgroundColor: 'var(--bg-main)', padding: '4px', borderRadius: 'var(--radius-buttons)' }}>
              {['All', 'Active', 'Paused', 'Draft'].map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  style={{
                    padding: '6px 16px',
                    border: 'none',
                    borderRadius: '4px',
                    backgroundColor: statusFilter === status ? '#fff' : 'transparent',
                    color: statusFilter === status ? 'var(--text-primary)' : 'var(--text-muted)',
                    boxShadow: statusFilter === status ? 'var(--shadow-sm)' : 'none',
                    fontWeight: statusFilter === status ? 500 : 400,
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    transition: 'all 0.2s'
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        <DataTable 
          columns={columns}
          data={data}
          loading={loading}
          selectable
          selectedRows={selectedIds}
          onSelectionChange={setSelectedIds}
        />
      </Card>
    </PageWrapper>
  );
}
