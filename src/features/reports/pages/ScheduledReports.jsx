import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import { reportService } from '../services/reportService';

export default function ScheduledReports() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const res = await reportService.getScheduledReports();
      setData(res);
      setLoading(false);
    };
    fetch();
  }, []);

  const columns = [
    { key: 'reportName', label: 'Report Name', render: (r) => <span style={{ fontWeight: 500 }}>{r.reportName}</span> },
    { key: 'frequency', label: 'Schedule', render: (r) => <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} className="text-muted"/>{r.frequency}</div> },
    { key: 'recipients', label: 'Recipients' },
    { key: 'format', label: 'Format' },
    { key: 'status', label: 'Status', render: (r) => <Badge variant={r.status === 'Active' ? 'success' : 'warning'}>{r.status}</Badge> }
  ];

  return (
    <PageWrapper
      title="Scheduled Reports"
      subtitle="Manage automated email exports of your reports."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/reports')}>Back</Button>
          <Button variant="primary" iconLeft={<Plus size={16} />}>New Schedule</Button>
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
