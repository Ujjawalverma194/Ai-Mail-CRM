import React, { useState, useEffect } from 'react';
import { Mail, RefreshCw, XCircle } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import { adminService } from '../services/adminService';
import { toast } from 'react-toastify';

export default function Invitations() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const res = await adminService.getInvitations();
      setData(res);
      setLoading(false);
    };
    fetch();
  }, []);

  const handleResend = (email) => {
    toast.info(`Resending invitation to ${email}`);
  };

  const columns = [
    { key: 'email', label: 'Email Address', render: (r) => <span style={{ fontWeight: 500 }}>{r.email}</span> },
    { key: 'role', label: 'Assigned Role' },
    { key: 'team', label: 'Assigned Team' },
    { key: 'status', label: 'Status', render: (r) => <Badge variant={r.status === 'Pending' ? 'warning' : 'danger'}>{r.status}</Badge> },
    { key: 'sentAt', label: 'Sent', render: (r) => <span className="text-muted">{new Date(r.sentAt).toLocaleDateString()}</span> },
    { key: 'actions', label: '', render: (r) => (
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button variant="ghost" size="sm" iconLeft={<RefreshCw size={14}/>} onClick={() => handleResend(r.email)}>Resend</Button>
        <Button variant="ghost" size="sm" iconLeft={<XCircle size={14}/>} style={{ color: 'var(--color-danger)' }}>Cancel</Button>
      </div>
    )}
  ];

  return (
    <PageWrapper 
      title="Pending Invitations" 
      subtitle="Manage outstanding invites to join the workspace."
      actions={<Button variant="primary" iconLeft={<Mail size={16}/>}>Invite Users</Button>}
    >
      <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', padding: 'var(--space-20)' }}>
        <DataTable columns={columns} data={data} loading={loading} />
      </div>
    </PageWrapper>
  );
}
