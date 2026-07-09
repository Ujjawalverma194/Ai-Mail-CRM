import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input/Input';
import { SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';

export default function AISettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('ai').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    await settingsService.updateSettings('ai', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>AI Settings</h2>
        <p>Configure the default behavior and limits for the AI writing assistant.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Model Preferences</h3>
          <p>Select the default engine and tone for generation.</p>
        </div>
        
        <div className="settings-row">
          <div className="settings-form-group">
            <label className="settings-form-label">Default AI Model</label>
            <select 
              className="input-field" 
              name="defaultModel" 
              value={data.defaultModel} 
              onChange={handleChange}
            >
              <option value="gpt-4o">GPT-4 Omni</option>
              <option value="gpt-4-turbo">GPT-4 Turbo</option>
              <option value="claude-3-opus">Claude 3 Opus</option>
              <option value="claude-3-sonnet">Claude 3 Sonnet</option>
            </select>
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">Writing Tone</label>
            <select 
              className="input-field" 
              name="writingTone" 
              value={data.writingTone} 
              onChange={handleChange}
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="persuasive">Persuasive</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>

        <div className="settings-form-group">
          <label className="settings-form-label">Creativity Level ({data.creativityLevel})</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Factual</span>
            <input 
              type="range" 
              name="creativityLevel"
              min="0" max="1" step="0.1"
              value={data.creativityLevel}
              onChange={handleChange}
              style={{ flex: 1, accentColor: 'var(--primary)' }}
            />
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Creative</span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Prompt Instructions</h3>
          <p>Provide global instructions that will be appended to every AI generation prompt.</p>
        </div>
        <div className="settings-form-group">
          <textarea
            className="input-field"
            name="promptPreferences"
            value={data.promptPreferences}
            onChange={handleChange}
            rows={4}
            style={{ width: '100%', resize: 'vertical' }}
            placeholder="e.g. Always keep sentences short and use active voice."
          />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Usage Limits</h3>
          <p>Set generation limits to control costs.</p>
        </div>
        <div className="settings-form-group">
          <label className="settings-form-label">Daily Generation Limit (Tokens)</label>
          <Input 
            type="number"
            name="dailyGenerationLimit"
            value={data.dailyGenerationLimit}
            onChange={handleChange}
          />
        </div>
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
