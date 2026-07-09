import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button/Button';
import Input from '../../../components/ui/Input/Input';
import { SettingsSwitch, SettingsSaveBar } from '../components/SettingsComponents';
import { settingsService } from '../services/settingsService';
import { Database, Upload, Download, RefreshCw } from 'lucide-react';

export default function BackupSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings('backup').then((res) => {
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
    await settingsService.updateSettings('backup', data);
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="settings-page-header">
        <h2>Backup & Restore</h2>
        <p>Safeguard your data and manage manual exports/imports.</p>
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Automated Backups</h3>
          <p>Configure scheduled backups of your workspace data.</p>
        </div>
        
        <SettingsSwitch 
          title="Enable Auto Backup" 
          description="Automatically backup contacts, templates, and campaigns."
          checked={data.autoBackup}
          onChange={handleToggle('autoBackup')}
        />

        {data.autoBackup && (
          <div className="settings-row" style={{ marginTop: '20px' }}>
            <div className="settings-form-group">
              <label className="settings-form-label">Backup Frequency</label>
              <select 
                className="input-field" 
                name="backupFrequency" 
                value={data.backupFrequency} 
                onChange={handleChange}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <div className="settings-form-group">
              <label className="settings-form-label">Retention Period (Days)</label>
              <Input 
                type="number"
                name="retentionDays"
                value={data.retentionDays}
                onChange={handleChange}
              />
            </div>
          </div>
        )}
      </div>

      <div className="settings-section">
        <div className="settings-section-header">
          <h3>Manual Actions</h3>
          <p>Export your data or restore from a previous backup file.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ width: 48, height: 48, backgroundColor: 'var(--surface-hover)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Download size={24} color="var(--primary)" />
            </div>
            <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-primary)' }}>Export Data</h4>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Download a complete JSON snapshot of your current workspace.</p>
            <Button variant="outline" fullWidth>Generate Export</Button>
          </div>

          <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ width: 48, height: 48, backgroundColor: 'var(--surface-hover)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Upload size={24} color="var(--primary)" />
            </div>
            <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-primary)' }}>Import / Restore</h4>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Upload a previous backup file to restore your workspace state.</p>
            <Button variant="outline" fullWidth>Upload File</Button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Recent Backups</h3>
            <p>Available snapshots for immediate restoration.</p>
          </div>
          <Button variant="ghost" size="sm" iconLeft={<RefreshCw size={16} />}>Refresh</Button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { id: 1, date: 'Today, 02:00 AM', size: '12.4 MB', type: 'Automated' },
            { id: 2, date: 'Yesterday, 02:00 AM', size: '12.3 MB', type: 'Automated' },
            { id: 3, date: 'Oct 15, 2023, 14:30 PM', size: '11.8 MB', type: 'Manual' },
          ].map(backup => (
            <div key={backup.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Database size={20} color="var(--text-secondary)" />
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)' }}>{backup.date}</h4>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    {backup.size} • {backup.type} Backup
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm">Restore</Button>
            </div>
          ))}
        </div>
      </div>

      <SettingsSaveBar onSave={handleSave} isSaving={saving} />
    </div>
  );
}
