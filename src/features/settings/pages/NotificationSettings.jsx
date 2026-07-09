import React, { useState, useEffect } from 'react';
import { SettingsSwitch, SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';

export default function NotificationSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('notifications').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handleToggle = (key) => (val) => {
    setData({ ...data, [key]: val });
  };

  const handleSave = async () => {
    setSaving(true);
    await settingsService.updateSettings('notifications', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Notification Settings</h2>
        <p>Control how and when you receive alerts and updates.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Delivery Channels</h3>
          <p>Where do you want to receive notifications?</p>
        </div>
        
        <SettingsSwitch 
          title="Email Notifications" 
          description="Receive important updates via email."
          checked={data.emailNotifications}
          onChange={handleToggle('emailNotifications')}
        />
        <SettingsSwitch 
          title="Browser Push Notifications" 
          description="Get desktop alerts even when the app is closed."
          checked={data.browserNotifications}
          onChange={handleToggle('browserNotifications')}
        />
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Alert Types</h3>
          <p>What kind of events should trigger a notification?</p>
        </div>

        <SettingsSwitch 
          title="Campaign Alerts" 
          description="Notify me when a campaign starts sending, finishes, or encounters errors."
          checked={data.campaignAlerts}
          onChange={handleToggle('campaignAlerts')}
        />
        <SettingsSwitch 
          title="Security Alerts" 
          description="Alerts for new logins from unrecognized devices or IP addresses."
          checked={data.securityAlerts}
          onChange={handleToggle('securityAlerts')}
        />
        <SettingsSwitch 
          title="Weekly Summary Reports" 
          description="A weekly digest of your workspace performance."
          checked={data.weeklyReports}
          onChange={handleToggle('weeklyReports')}
        />
        <SettingsSwitch 
          title="Product Updates & Marketing" 
          description="News about new features, tips, and promotional offers."
          checked={data.marketingNotifications}
          onChange={handleToggle('marketingNotifications')}
        />
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
