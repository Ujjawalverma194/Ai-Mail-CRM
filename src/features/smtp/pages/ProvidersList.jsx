import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Server, Settings, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import { smtpService } from '../services/smtpService';

export default function ProvidersList() {
  const navigate = useNavigate();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const res = await smtpService.getProviders();
      setProviders(res);
      setLoading(false);
    };
    fetch();
  }, []);

  return (
    <PageWrapper
      title="SMTP Providers"
      subtitle="Configure and manage your sending engines."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/smtp')}>Back</Button>
          <Button variant="primary" iconLeft={<Plus size={16} />} onClick={() => navigate('/smtp/providers/new')}>Add Provider</Button>
        </div>
      }
    >
      
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: '80px', borderRadius: '8px' }} />)}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
          {providers.map(p => (
            <Card key={p.id} style={{ padding: 'var(--space-20)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="hover:shadow-md">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-20)' }}>
                <div style={{ width: 48, height: 48, borderRadius: '8px', backgroundColor: 'var(--bg-main)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Server size={24} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)', marginBottom: '4px' }}>
                    <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{p.name}</h4>
                    {p.isDefault && <Badge variant="primary">Default</Badge>}
                    <Badge variant={p.status === 'Active' ? 'success' : p.status === 'Failed' ? 'danger' : 'neutral'}>{p.status}</Badge>
                  </div>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>{p.provider} • {p.host}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                <div style={{ textAlign: 'right', marginRight: 'var(--space-24)' }}>
                  <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.75rem', textTransform: 'uppercase' }}>Daily Limit</p>
                  <p style={{ margin: 0, fontWeight: 500 }}>{p.dailyLimit.toLocaleString()}</p>
                </div>
                <Button variant="outline" iconLeft={<Settings size={16} />}>Configure</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

    </PageWrapper>
  );
}
