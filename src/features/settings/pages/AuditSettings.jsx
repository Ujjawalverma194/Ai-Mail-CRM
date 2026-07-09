import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button/Button';
import Input from '../../../components/ui/Input/Input';
import { SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';
import { Download, Search } from 'lucide-react';

export default function AuditSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('audit').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    await settingsService.updateSettings('audit', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Audit Logs</h2>
        <p>Monitor system activity, user actions, and security events.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Log Retention</h3>
          <p>Configure how long audit data is kept.</p>
        </div>
        
        <div className="settings-form-group">
          <label className="settings-form-label">Data Retention Period (Days)</label>
          <Input 
            type="number"
            name="logRetentionDays"
            value={data.logRetentionDays}
            onChange={handleChange}
            style={{ maxWidth: '200px' }}
          />
          <p className="settings-form-help">Logs older than {data.logRetentionDays} days will be automatically deleted.</p>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Export Logs</h3>
            <p>Download audit logs for compliance and external analysis.</p>
          </div>
        </div>
        
        <div className="settings-row" style={{ alignItems: 'flex-end' }}>
          <div className="settings-form-group">
            <label className="settings-form-label">Start Date</label>
            <Input type="date" />
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">End Date</label>
            <Input type="date" />
          </div>
          <div className="settings-form-group">
            <Button variant="outline" iconLeft={<Download size={16} />}>Export CSV</Button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Recent Activity</h3>
            <p>The 5 most recent actions in your workspace.</p>
          </div>
          <Button variant="ghost" size="sm" iconLeft={<Search size={16} />}>View All Logs</Button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { id: 1, user: 'John Doe', action: 'Created campaign "Summer Sale"', time: '10 mins ago' },
            { id: 2, user: 'System', action: 'Automated backup completed', time: '1 hour ago' },
            { id: 3, user: 'Jane Smith', action: 'Updated Email Settings', time: '2 hours ago' },
            { id: 4, user: 'John Doe', action: 'Logged in', time: '3 hours ago' },
            { id: 5, user: 'Jane Smith', action: 'Added new API Key', time: '1 day ago' },
          ].map(log => (
            <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
              <div>
                <span style={{ fontWeight: 500, color: 'var(--text-primary)', marginRight: '8px' }}>{log.user}</span>
                <span style={{ color: 'var(--text-secondary)' }}>{log.action}</span>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{log.time}</span>
            </div>
          ))}
        </div>
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
