import React, { useState } from 'react';
import { ArrowLeft, Save, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import TestConnectionModal from '../components/TestConnectionModal';
import { smtpService } from '../services/smtpService';
import { toast } from 'react-toastify';

export default function ProviderForm() {
  const navigate = useNavigate();
  const [showTestModal, setShowTestModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState({
    name: '',
    provider: 'SendGrid',
    host: '',
    port: '587',
    username: '',
    password: '',
    encryption: 'TLS',
    senderName: '',
    senderEmail: '',
    id: ''
  });

  const handleChange = (e) => setConfig(p => ({...p, [e.target.name]: e.target.value }));

  const handleSaveProvider = async () => {
    try {
      setSaving(true);
      const created = await smtpService.createProvider(config);
      setConfig((prev) => ({ ...prev, id: created.id }));
      toast.success('SMTP provider saved');
      navigate('/smtp/providers');
    } catch (error) {
      toast.error(error?.message || 'Failed to save provider');
    } finally {
      setSaving(false);
    }
  };

  const headerActions = (
    <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
      <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/smtp/providers')}>Cancel</Button>
      <Button variant="outline" iconLeft={<Activity size={16} />} onClick={() => setShowTestModal(true)}>Test Connection</Button>
      <Button variant="primary" iconLeft={<Save size={16} />} onClick={handleSaveProvider} loading={saving}>Save Provider</Button>
    </div>
  );

  return (
    <PageWrapper title="Add SMTP Provider" subtitle="Configure connection details." actions={headerActions}>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', maxWidth: '800px' }}>
        
        <Card style={{ padding: 'var(--space-24)' }}>
          <h3 style={{ margin: '0 0 var(--space-24)', fontSize: '1.125rem' }}>Basic Settings</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-20)' }}>
            <Input label="Internal Name" name="name" placeholder="e.g. Primary SendGrid" value={config.name} onChange={handleChange} />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Provider Type</label>
              <select name="provider" value={config.provider} onChange={handleChange} style={{ padding: '10px 12px', borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-input)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
                <option value="SendGrid">SendGrid</option>
                <option value="Amazon SES">Amazon SES</option>
                <option value="Mailgun">Mailgun</option>
                <option value="Postmark">Postmark</option>
                <option value="Brevo">Brevo</option>
                <option value="Custom SMTP">Custom SMTP</option>
              </select>
            </div>
          </div>
        </Card>

        <Card style={{ padding: 'var(--space-24)' }}>
          <h3 style={{ margin: '0 0 var(--space-24)', fontSize: '1.125rem' }}>Connection Details</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 'var(--space-20)', marginBottom: 'var(--space-20)' }}>
            <Input label="SMTP Host" name="host" placeholder="smtp.sendgrid.net" value={config.host} onChange={handleChange} />
            <Input label="Port" name="port" placeholder="587" value={config.port} onChange={handleChange} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Encryption</label>
              <select name="encryption" value={config.encryption} onChange={handleChange} style={{ padding: '10px 12px', borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-input)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
                <option value="TLS">STARTTLS / TLS</option>
                <option value="SSL">SSL</option>
                <option value="None">None</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-20)' }}>
            <Input label="Username" name="username" placeholder="apikey" value={config.username} onChange={handleChange} />
            <Input label="Password / API Key" type="password" name="password" placeholder="••••••••••••••••" value={config.password} onChange={handleChange} />
          </div>
        </Card>

        <Card style={{ padding: 'var(--space-24)' }}>
          <h3 style={{ margin: '0 0 var(--space-24)', fontSize: '1.125rem' }}>Default Sender Identity</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-20)' }}>
            <Input label="From Name" name="senderName" placeholder="John from Acme Corp" value={config.senderName} onChange={handleChange} />
            <Input label="From Email" name="senderEmail" placeholder="john@acmecorp.com" value={config.senderEmail} onChange={handleChange} />
          </div>
        </Card>

      </div>

      <TestConnectionModal isOpen={showTestModal} onClose={() => setShowTestModal(false)} config={config} />

    </PageWrapper>
  );
}
