import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button/Button';
import { settingsService } from '../services/settingsService';
import { CreditCard, Download } from 'lucide-react';

export default function BillingSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    settingsService.getSettings('billing').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;

  const usagePercent = (data.usage.emailsSent / data.usage.emailLimit) * 100;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Billing & Subscription</h2>
        <p>Manage your current plan, payment methods, and monitor usage.</p>
      </div>

      <div className="settings-section" style={{ backgroundColor: 'var(--primary-light, #EEF2FF)', borderColor: 'var(--primary, #4F46E5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: '0 0 8px 0', color: 'var(--primary, #4F46E5)' }}>{data.currentPlan} Plan</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Billed {data.billingCycle.toLowerCase()}. Next charge on {data.nextBillingDate}.</p>
          </div>
          <Button variant="primary">Upgrade Plan</Button>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Usage</h3>
          <p>Your current billing cycle usage.</p>
        </div>
        
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Emails Sent</span>
            <span style={{ color: 'var(--text-secondary)' }}>{data.usage.emailsSent.toLocaleString()} / {data.usage.emailLimit.toLocaleString()}</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-hover)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${usagePercent}%`, height: '100%', backgroundColor: usagePercent > 80 ? 'var(--warning, #F59E0B)' : 'var(--primary, #4F46E5)' }} />
          </div>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Resets on {data.nextBillingDate}.
          </p>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Payment Method</h3>
            <p>Your default payment method for subscription and overages.</p>
          </div>
          <Button variant="outline" size="sm">Update</Button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <CreditCard size={24} color="var(--text-secondary)" />
          <div>
            <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>{data.paymentMethod}</h4>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Expires 12/28</p>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Recent Invoices</h3>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
          <div>
            <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>Jan 1, 2024</h4>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>$299.00 • Paid</p>
          </div>
          <Button variant="ghost" size="sm" iconLeft={<Download size={16} />}>Download</Button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
          <div>
            <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>Dec 1, 2023</h4>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>$299.00 • Paid</p>
          </div>
          <Button variant="ghost" size="sm" iconLeft={<Download size={16} />}>Download</Button>
        </div>
      </div>

    </div>
  );
}
