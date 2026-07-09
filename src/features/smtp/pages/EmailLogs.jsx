import React, { useState, useEffect } from 'react';
import { ArrowLeft, Filter, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import { smtpService } from '../services/smtpService';

export default function EmailLogs() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const res = await smtpService.getLogs();
      setData(res);
      setLoading(false);
    };
    fetch();
  }, []);

  const columns = [
    { key: 'recipient', label: 'Recipient', render: (r) => <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.recipient}</span> },
    { key: 'subject', label: 'Subject', render: (r) => <span className="text-muted" style={{ display: 'inline-block', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.subject}</span> },
    { key: 'provider', label: 'Provider' },
    { key: 'campaign', label: 'Source', render: (r) => <Badge variant="neutral">{r.campaign}</Badge> },
    { key: 'status', label: 'Status', render: (r) => (
      <Badge variant={r.status === 'Delivered' ? 'success' : r.status === 'Bounced' ? 'warning' : 'danger'}>{r.status}</Badge>
    )},
    { key: 'opens', label: 'Opened', render: (r) => r.opens > 0 ? <span style={{ color: 'var(--color-success)' }}>Yes</span> : <span className="text-muted">No</span> },
    { key: 'sentTime', label: 'Timestamp', render: (r) => <span className="text-muted">{new Date(r.sentTime).toLocaleString()}</span> }
  ];

  return (
    <PageWrapper
      title="Email Logs"
      subtitle="Detailed delivery records for the last 30 days."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/smtp')}>Back</Button>
          <Button variant="outline" iconLeft={<Filter size={16} />}>Filter Logs</Button>
          <Button variant="primary" iconLeft={<Download size={16} />}>Export CSV</Button>
        </div>
      }
    >
      <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', padding: 'var(--space-20)' }}>
        <DataTable 
          columns={columns}
          data={data}
          loading={loading}
          pagination={true}
        />
      </div>
    </PageWrapper>
  );
}
