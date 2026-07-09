import React, { useState, useEffect } from 'react';
import { Users, HardDrive, LayoutTemplate, Settings } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Card from '../../../components/ui/Card';
import { adminService } from '../services/adminService';

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    adminService.getOverview().then(setData);
  }, []);

  if (!data) return <PageWrapper title="Admin Workspace"><div className="skeleton" style={{ height: '400px' }} /></PageWrapper>;

  const usagePercent = (data.storageUsed / data.storageLimit) * 100;
  const userPercent = (data.activeUsers / data.seatLimit) * 100;

  return (
    <PageWrapper title="Organization Overview" subtitle="High-level view of your CRM workspace settings.">
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
        
        <Card style={{ padding: 'var(--space-24)' }}>
          <h4 className="text-muted" style={{ margin: '0 0 16px', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Plan Details</h4>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>{data.plan}</h2>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Workspace ID: {data.workspaceId}</p>
        </Card>

        <Card style={{ padding: 'var(--space-24)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h4 className="text-muted" style={{ margin: 0, fontSize: '0.875rem', textTransform: 'uppercase' }}>Active Seats</h4>
            <Users size={18} className="text-muted" />
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>{data.activeUsers} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ {data.seatLimit}</span></h2>
          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${userPercent}%`, height: '100%', backgroundColor: 'var(--color-primary)' }} />
          </div>
        </Card>

        <Card style={{ padding: 'var(--space-24)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h4 className="text-muted" style={{ margin: 0, fontSize: '0.875rem', textTransform: 'uppercase' }}>Storage Used</h4>
            <HardDrive size={18} className="text-muted" />
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>{data.storageUsed} GB <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ {data.storageLimit} GB</span></h2>
          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${usagePercent}%`, height: '100%', backgroundColor: 'var(--color-success)' }} />
          </div>
        </Card>

      </div>

    </PageWrapper>
  );
}
