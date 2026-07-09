import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input/Input';
import Button from '../../../components/ui/Button/Button';
import { SettingsSwitch, SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';
import { Smartphone, Monitor } from 'lucide-react';

export default function SecuritySettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('security').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleToggle = (key) => (val) => {
    setData({ ...data, [key]: val });
  };

  const handleSave = async () => {
    setSaving(true);
    await settingsService.updateSettings('security', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Security Settings</h2>
        <p>Manage passwords, authentication, and active sessions.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Authentication</h3>
          <p>Secure your account access.</p>
        </div>
        
        <div className="settings-form-group">
          <label className="settings-form-label">Password Policy</label>
          <select 
            className="input-field" 
            name="passwordPolicy" 
            value={data.passwordPolicy} 
            onChange={handleChange}
          >
            <option value="standard">Standard (Minimum 8 characters)</option>
            <option value="strong">Strong (Minimum 12 characters, mix of types)</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        <div style={{ marginTop: 24 }}>
          <SettingsSwitch 
            title="Two-Factor Authentication (2FA)" 
            description="Require an extra verification step during login."
            checked={data.twoFactorAuth}
            onChange={handleToggle('twoFactorAuth')}
          />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Access Control</h3>
          <p>Manage session lengths and IP restrictions.</p>
        </div>

        <div className="settings-form-group">
          <label className="settings-form-label">Idle Session Timeout (Minutes)</label>
          <Input 
            type="number"
            name="sessionTimeoutMinutes"
            value={data.sessionTimeoutMinutes}
            onChange={handleChange}
          />
          <p className="settings-form-help">Users will be logged out automatically after this period of inactivity.</p>
        </div>

        <div className="settings-form-group">
          <label className="settings-form-label">Allowed IP Addresses</label>
          <textarea
            className="input-field"
            name="allowedIPs"
            value={data.allowedIPs}
            onChange={handleChange}
            rows={3}
            style={{ width: '100%', resize: 'vertical' }}
            placeholder="e.g. 192.168.1.1, 10.0.0.0/24 (Leave blank to allow all)"
          />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Active Sessions & Trusted Devices</h3>
          <p>Review devices that currently have access to your account.</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Monitor size={20} color="var(--primary)" />
              <div>
                <p style={{ margin: 0, fontWeight: 500, color: 'var(--text-primary)' }}>MacBook Pro (Current Session)</p>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>San Francisco, CA • Chrome</p>
              </div>
            </div>
            <span style={{ fontSize: '0.875rem', color: 'var(--success)' }}>Active Now</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Smartphone size={20} color="var(--text-secondary)" />
              <div>
                <p style={{ margin: 0, fontWeight: 500, color: 'var(--text-primary)' }}>iPhone 13</p>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>New York, NY • Safari</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Revoke Access</Button>
          </div>
        </div>
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
