import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input/Input';
import { SettingsSwitch, SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';

export default function EmailSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('email').then((res) => {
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
    await settingsService.updateSettings('email', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Email Settings</h2>
        <p>Configure default sender profiles and tracking options.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Sender Identity</h3>
          <p>Default information used for outbound campaigns.</p>
        </div>
        
        <div className="settings-row">
          <div className="settings-form-group">
            <label className="settings-form-label">Default Sender Name</label>
            <Input 
              name="defaultSenderName"
              value={data.defaultSenderName}
              onChange={handleChange}
              placeholder="e.g. John from Acme"
            />
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">Default Sender Email</label>
            <Input 
              name="defaultSenderEmail"
              value={data.defaultSenderEmail}
              onChange={handleChange}
              placeholder="e.g. hello@acme.com"
            />
          </div>
        </div>

        <div className="settings-form-group">
          <label className="settings-form-label">Reply-To Email</label>
          <Input 
            name="replyToEmail"
            value={data.replyToEmail}
            onChange={handleChange}
            placeholder="e.g. support@acme.com"
          />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Tracking & Templates</h3>
          <p>Manage default templates and tracking preferences.</p>
        </div>

        <div className="settings-form-group">
          <label className="settings-form-label">Default Email Template</label>
          <select 
            className="input-field" 
            name="defaultTemplateId" 
            value={data.defaultTemplateId} 
            onChange={handleChange}
          >
            <option value="temp_1">Standard Newsletter</option>
            <option value="temp_2">Product Announcement</option>
            <option value="temp_3">Plain Text</option>
          </select>
        </div>

        <div style={{ marginTop: 24 }}>
          <SettingsSwitch 
            title="Track Email Opens" 
            description="Insert an invisible tracking pixel to monitor open rates."
            checked={data.trackOpens}
            onChange={handleToggle('trackOpens')}
          />
          <SettingsSwitch 
            title="Track Link Clicks" 
            description="Wrap links to track subscriber clicks."
            checked={data.trackClicks}
            onChange={handleToggle('trackClicks')}
          />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Global Signature</h3>
          <p>This signature will be appended to plain-text campaigns automatically.</p>
        </div>
        <div className="settings-form-group">
          <textarea
            className="input-field"
            name="signature"
            value={data.signature}
            onChange={handleChange}
            rows={5}
            style={{ width: '100%', resize: 'vertical' }}
          />
        </div>
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
