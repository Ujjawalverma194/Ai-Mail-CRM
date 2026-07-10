import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import { smtpService } from '../services/smtpService';
import { toast } from 'react-toastify';

export default function SendingDomains() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDomains = async () => {
    setLoading(true);
    const res = await smtpService.getDomains();
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    fetchDomains();
  }, []);

  const handleVerify = async (id) => {
    toast.info('Verifying DNS records...');
    await smtpService.verifyDomain(id);
    toast.success('Domain verified!');
    fetchDomains();
  };

  const StatusIcon = ({ status }) => {
    if (status === 'Verified') return <CheckCircle size={16} color="var(--color-success)" />;
    if (status === 'Pending') return <AlertCircle size={16} color="var(--color-warning)" />;
    return <XCircle size={16} color="var(--color-danger)" />;
  };

  const columns = [
    { key: 'domain', label: 'Domain', render: (r) => <span style={{ fontWeight: 500 }}>{r.domain}</span> },
    { key: 'status', label: 'Status', render: (r) => <Badge variant={r.status === 'Verified' ? 'success' : r.status === 'Pending' ? 'warning' : 'danger'}>{r.status}</Badge> },
    { key: 'spf', label: 'SPF', render: (r) => <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><StatusIcon status={r.spf}/> {r.spf}</div> },
    { key: 'dkim', label: 'DKIM', render: (r) => <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><StatusIcon status={r.dkim}/> {r.dkim}</div> },
    { key: 'dmarc', label: 'DMARC', render: (r) => <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><StatusIcon status={r.dmarc}/> {r.dmarc}</div> },
    { key: 'actions', label: '', render: (r) => (
      <Button variant="ghost" iconLeft={<RefreshCw size={14}/>} onClick={() => handleVerify(r.id)}>Verify</Button>
    ) }
  ];

  return (
    <PageWrapper
      title="Sending Domains"
      subtitle="Authenticate your domains to ensure high deliverability."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/smtp')}>Back</Button>
          <Button variant="primary" onClick={() => navigate('/smtp/providers/new')}>Add Domain</Button>
        </div>
      }
    >
      <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', padding: 'var(--space-20)' }}>
        <DataTable 
          columns={columns}
          data={data}
          loading={loading}
        />
      </div>
    </PageWrapper>
  );
}
