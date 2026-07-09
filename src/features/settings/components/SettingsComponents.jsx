import React from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button/Button';

export const SettingsSwitch = ({ title, description, checked, onChange }) => {
  return (
    <div className="settings-switch-row">
      <div className="settings-switch-info">
        <h4>{title}</h4>
        {description && <p>{description}</p>}
      </div>
      <div 
        onClick={() => onChange(!checked)}
        style={{
          width: 44,
          height: 24,
          backgroundColor: checked ? 'var(--primary, #4F46E5)' : 'var(--border, #E2E8F0)',
          borderRadius: 24,
          padding: 2,
          cursor: 'pointer',
          display: 'flex',
          justifyContent: checked ? 'flex-end' : 'flex-start',
          transition: 'background-color 0.2s ease'
        }}
      >
        <motion.div
          layout
          style={{
            width: 20,
            height: 20,
            backgroundColor: '#FFF',
            borderRadius: '50%',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
          }}
        />
      </div>
    </div>
  );
};

export const SettingsSaveBar = ({ onSave, isSaving }) => {
  return (
    <div className="settings-actions">
      <Button variant="outline" disabled={isSaving}>Cancel</Button>
      <Button 
        variant="primary" 
        onClick={onSave} 
        loading={isSaving}
      >
        Save Changes
      </Button>
    </div>
  );
};
