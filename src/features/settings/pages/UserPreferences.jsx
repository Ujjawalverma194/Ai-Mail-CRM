import React, { useState, useEffect } from 'react';
import { SettingsSwitch, SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';

export default function UserPreferences() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('preferences').then((res) => {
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
    await settingsService.updateSettings('preferences', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>User Preferences</h2>
        <p>Customize your personal experience within the app.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Display & Theme</h3>
          <p>Adjust how the application looks for you.</p>
        </div>
        
        <div className="settings-row">
          <div className="settings-form-group">
            <label className="settings-form-label">Theme</label>
            <select 
              className="input-field" 
              name="theme" 
              value={data.theme} 
              onChange={handleChange}
            >
              <option value="system">System Default</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div className="settings-form-group">
            <label className="settings-form-label">Information Density</label>
            <select 
              className="input-field" 
              name="density" 
              value={data.density} 
              onChange={handleChange}
            >
              <option value="comfortable">Comfortable</option>
              <option value="compact">Compact</option>
            </select>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Accessibility</h3>
          <p>Features to make the app easier to use.</p>
        </div>

        <SettingsSwitch 
          title="Enable Keyboard Shortcuts" 
          description="Use keyboard shortcuts to navigate faster."
          checked={data.keyboardShortcuts}
          onChange={handleToggle('keyboardShortcuts')}
        />
        <SettingsSwitch 
          title="High Contrast Mode" 
          description="Increase contrast for better readability."
          checked={data.highContrast}
          onChange={handleToggle('highContrast')}
        />
        <SettingsSwitch 
          title="Reduce Motion" 
          description="Disable unnecessary animations across the app."
          checked={data.reduceMotion}
          onChange={handleToggle('reduceMotion')}
        />
        <SettingsSwitch 
          title="Show Tooltips" 
          description="Display helpful tooltips when hovering over elements."
          checked={data.showTooltips}
          onChange={handleToggle('showTooltips')}
        />
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
