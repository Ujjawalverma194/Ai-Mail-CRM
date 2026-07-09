import React from 'react';
import Card from '../../../components/ui/Card';

const MODULES = [
  'Dashboard', 'Contacts', 'Campaigns', 'Templates', 
  'AI', 'Automation', 'Analytics', 'Reports', 'SMTP', 'Users'
];

const ACTIONS = ['View', 'Create', 'Edit', 'Delete', 'Export', 'Approve'];

export default function PermissionMatrix({ selectedRole }) {
  // In a real app, these checkboxes would map to a complex state object.
  // Here we'll simulate the UI state based on the role name.
  
  const isChecked = (mod, action) => {
    if (!selectedRole) return false;
    if (selectedRole.name === 'Admin') return true;
    if (selectedRole.name === 'Viewer' && action === 'View') return true;
    if (selectedRole.name === 'Support Agent' && mod === 'Contacts' && action === 'View') return true;
    
    // Randomize for others just for visual mock effect
    if (selectedRole.name === 'Marketing Manager' && ['Campaigns', 'Templates', 'Reports'].includes(mod)) {
      if (action !== 'Delete') return true;
    }
    return false;
  };

  if (!selectedRole) {
    return (
      <Card style={{ padding: 'var(--space-48)', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>Select a role from the sidebar to view or edit its permissions.</p>
      </Card>
    );
  }

  return (
    <Card style={{ overflow: 'hidden' }}>
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.125rem' }}>{selectedRole.name} Permissions</h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>{selectedRole.description}</p>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-divider)' }}>
              <th style={{ padding: '16px var(--space-20)', textAlign: 'left', fontWeight: 500, color: 'var(--text-secondary)' }}>Module</th>
              {ACTIONS.map(action => (
                <th key={action} style={{ padding: '16px 8px', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{action}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MODULES.map((mod, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid var(--border-divider)' }}>
                <td style={{ padding: '16px var(--space-20)', textAlign: 'left', fontWeight: 500 }}>{mod}</td>
                {ACTIONS.map(action => (
                  <td key={action} style={{ padding: '16px 8px' }}>
                    <input 
                      type="checkbox" 
                      checked={isChecked(mod, action)} 
                      readOnly
                      style={{ 
                        width: '16px', height: '16px', cursor: 'pointer', 
                        accentColor: 'var(--color-primary)' 
                      }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
