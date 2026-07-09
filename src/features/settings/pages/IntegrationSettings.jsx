import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button/Button';
import { settingsService } from '../services/settingsService';
import { Link as LinkIcon, Key, Plus } from 'lucide-react';

export default function IntegrationSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    settingsService.getSettings('integrations').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Integration Settings</h2>
        <p>Connect with third-party apps and manage your API keys.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Connected Apps</h3>
            <p>Native integrations for seamless workflows.</p>
          </div>
          <Button variant="outline" size="sm" iconLeft={<Plus size={16} />}>Browse Apps</Button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {data.connectedApps.map((app) => (
            <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: 40, height: 40, backgroundColor: 'var(--surface-hover)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LinkIcon size={20} color="var(--text-secondary)" />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>{app.name}</h4>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    padding: '2px 8px', 
                    borderRadius: '12px', 
                    backgroundColor: app.status === 'connected' ? 'var(--success-light, #DCFCE7)' : 'var(--surface-hover)', 
                    color: app.status === 'connected' ? 'var(--success, #16A34A)' : 'var(--text-secondary)'
                  }}>
                    {app.status === 'connected' ? 'Connected' : 'Not Connected'}
                  </span>
                </div>
              </div>
              <Button variant={app.status === 'connected' ? 'outline' : 'primary'} size="sm">
                {app.status === 'connected' ? 'Configure' : 'Connect'}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>API Keys</h3>
            <p>Manage your keys for REST API access.</p>
          </div>
          <Button variant="primary" size="sm" iconLeft={<Plus size={16} />}>Generate Key</Button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {data.apiKeys.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '24px 0' }}>No API keys generated.</p>
          ) : (
            data.apiKeys.map((key) => (
              <div key={key.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid var(--border)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <Key size={20} color="var(--text-secondary)" />
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>{key.name}</h4>
                    <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      Created: {key.created} • Last used: {key.lastUsed}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Revoke</Button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Webhooks</h3>
            <p>Send real-time data to external services.</p>
          </div>
          <Button variant="outline" size="sm" iconLeft={<Plus size={16} />}>Add Webhook</Button>
        </div>
        
        {data.webhooks.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '24px 0' }}>No webhooks configured.</p>
        ) : (
          <div>{/* List webhooks */}</div>
        )}
      </div>

    </div>
  );
}
