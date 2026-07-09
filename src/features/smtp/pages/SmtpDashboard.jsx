import React, { useState, useEffect } from 'react';
import { Server, Shield, Activity, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import { smtpService } from '../services/smtpService';
import HealthMonitor from '../components/HealthMonitor';

export default function SmtpDashboard() {
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const res = await smtpService.getHealthMetrics();
      setMetrics(res);
      setLoading(false);
    };
    fetch();
  }, []);

  const navCards = [
    { title: 'SMTP Providers', desc: 'Manage your email sending servers', icon: Server, path: '/smtp/providers', color: 'var(--color-primary)' },
    { title: 'Sending Domains', desc: 'Authenticate domains with SPF/DKIM', icon: Shield, path: '/smtp/domains', color: 'var(--color-success)' },
    { title: 'Email Logs', desc: 'View delivery status of individual emails', icon: Activity, path: '/smtp/logs', color: 'var(--color-warning)' }
  ];

  return (
    <PageWrapper
      title="SMTP & Delivery Infrastructure"
      subtitle="Monitor and manage your email sending engines."
    >
      
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
          <div className="skeleton" style={{ height: '120px', borderRadius: '8px' }} />
          <div className="skeleton" style={{ height: '120px', borderRadius: '8px' }} />
          <div className="skeleton" style={{ height: '120px', borderRadius: '8px' }} />
        </div>
      ) : (
        <HealthMonitor metrics={metrics} />
      )}

      <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1.125rem' }}>Management Areas</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-24)' }}>
        {navCards.map((card, idx) => (
          <Card 
            key={idx} 
            className="hover:shadow-md"
            style={{ padding: 'var(--space-24)', cursor: 'pointer', transition: 'box-shadow 0.2s', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-16)' }}
            onClick={() => navigate(card.path)}
          >
            <div style={{ width: 48, height: 48, borderRadius: '12px', backgroundColor: 'var(--bg-main)', color: card.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <card.icon size={24} />
            </div>
            <div>
              <h4 style={{ margin: '0 0 8px', fontSize: '1.125rem' }}>{card.title}</h4>
              <p className="text-muted" style={{ margin: '0 0 var(--space-16)', fontSize: '0.875rem' }}>{card.desc}</p>
              <Button variant="ghost" style={{ padding: 0 }}>Manage &rarr;</Button>
            </div>
          </Card>
        ))}
      </div>

    </PageWrapper>
  );
}
