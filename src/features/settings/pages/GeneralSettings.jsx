import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input/Input';
import { SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';

export default function GeneralSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('general').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    await settingsService.updateSettings('general', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>General Settings</h2>
        <p>Manage your workspace and organization details.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Workspace Information</h3>
          <p>Update your workspace identity and branding.</p>
        </div>
        
        <div className="settings-row">
          <div className="settings-form-group">
            <label className="settings-form-label">Workspace Name</label>
            <Input 
              name="workspaceName"
              value={data.workspaceName}
              onChange={handleChange}
              placeholder="e.g. Acme Marketing"
            />
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">Organization Name</label>
            <Input 
              name="organizationName"
              value={data.organizationName}
              onChange={handleChange}
              placeholder="e.g. Acme Corp"
            />
          </div>
        </div>

        <div className="settings-form-group">
          <label className="settings-form-label">Primary Brand Color (Hex)</label>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ 
              width: 36, height: 36, borderRadius: '50%', 
              backgroundColor: data.primaryColor, border: '1px solid #E2E8F0' 
            }} />
            <Input 
              name="primaryColor"
              value={data.primaryColor}
              onChange={handleChange}
              placeholder="#000000"
              style={{ width: '120px' }}
            />
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Localization</h3>
          <p>Set your region, language, and display formats.</p>
        </div>

        <div className="settings-row">
          <div className="settings-form-group">
            <label className="settings-form-label">Language</label>
            <select 
              className="input-field" 
              name="language" 
              value={data.language} 
              onChange={handleChange}
            >
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">Timezone</label>
            <select 
              className="input-field" 
              name="timezone" 
              value={data.timezone} 
              onChange={handleChange}
            >
              <option value="UTC">UTC (Universal Coordinated Time)</option>
              <option value="EST">Eastern Standard Time</option>
              <option value="PST">Pacific Standard Time</option>
            </select>
          </div>
        </div>

        <div className="settings-row">
          <div className="settings-form-group">
            <label className="settings-form-label">Currency</label>
            <select 
              className="input-field" 
              name="currency" 
              value={data.currency} 
              onChange={handleChange}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">Date Format</label>
            <select 
              className="input-field" 
              name="dateFormat" 
              value={data.dateFormat} 
              onChange={handleChange}
            >
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            </select>
          </div>
        </div>
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
