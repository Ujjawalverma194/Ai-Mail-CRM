import React, { useState, useEffect } from 'react';
import { Download, Search, Filter } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { adminService } from '../services/adminService';

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getActivityLogs().then(res => {
      setLogs(res);
      setLoading(false);
    });
  }, []);

  const getActionBadge = (action) => {
    if (action.includes('Login')) return 'success';
    if (action.includes('Created') || action.includes('Invited')) return 'primary';
    if (action.includes('Changed') || action.includes('Configured')) return 'warning';
    return 'neutral';
  };

  const columns = [
    { key: 'user', label: 'User', render: (r) => <span style={{ fontWeight: 500 }}>{r.user}</span> },
    { key: 'action', label: 'Action Taken', render: (r) => <Badge variant={getActionBadge(r.action)}>{r.action}</Badge> },
    { key: 'ip', label: 'IP Address', render: (r) => <span className="text-muted" style={{ fontFamily: 'monospace' }}>{r.ip}</span> },
    { key: 'timestamp', label: 'Timestamp', render: (r) => <span className="text-muted">{new Date(r.timestamp).toLocaleString()}</span> }
  ];

  return (
    <PageWrapper 
      title="Activity Logs" 
      subtitle="Security audit trail for the entire workspace."
      actions={<Button variant="outline" iconLeft={<Download size={16}/>}>Export Logs</Button>}
    >
      <div style={{ display: 'flex', gap: 'var(--space-12)', marginBottom: 'var(--space-20)' }}>
        <div style={{ width: '300px' }}>
          <Input placeholder="Search logs by user or action..." icon={<Search size={16} />} />
        </div>
        <Button variant="ghost" iconLeft={<Filter size={16} />}>Advanced Filters</Button>
      </div>

      <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', padding: 'var(--space-20)' }}>
        <DataTable columns={columns} data={logs} loading={loading} pagination={true} />
      </div>
    </PageWrapper>
  );
}
