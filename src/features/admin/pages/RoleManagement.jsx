import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { adminService } from '../services/adminService';
import PermissionMatrix from '../components/PermissionMatrix';

export default function RoleManagement() {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getRoles().then(res => {
      setRoles(res);
      setSelectedRole(res[0]); // Select first by default
      setLoading(false);
    });
  }, []);

  return (
    <PageWrapper 
      title="Roles & Permissions" 
      subtitle="Define granular access control across all modules."
      actions={<Button variant="primary" iconLeft={<Plus size={16}/>}>Create Custom Role</Button>}
    >
      
      <div style={{ display: 'flex', gap: 'var(--space-24)', height: 'calc(100vh - 200px)' }}>
        
        {/* Roles Sidebar */}
        <Card style={{ width: '300px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: 'var(--space-16)', borderBottom: '1px solid var(--border-divider)' }}>
            <h3 style={{ margin: 0, fontSize: '1rem' }}>Roles</h3>
          </div>
          <div style={{ overflowY: 'auto', flex: 1, padding: 'var(--space-12)' }}>
            {loading ? (
              <div className="skeleton" style={{ height: '400px' }} />
            ) : (
              roles.map(r => (
                <div 
                  key={r.id} 
                  onClick={() => setSelectedRole(r)}
                  style={{ 
                    padding: 'var(--space-12)', 
                    borderRadius: 'var(--radius-buttons)', 
                    cursor: 'pointer',
                    marginBottom: '4px',
                    backgroundColor: selectedRole?.id === r.id ? 'var(--color-primary)' : 'transparent',
                    color: selectedRole?.id === r.id ? 'white' : 'var(--text-primary)'
                  }}
                >
                  <p style={{ margin: 0, fontWeight: 500 }}>{r.name}</p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.75rem', opacity: selectedRole?.id === r.id ? 0.9 : 0.6 }}>{r.userCount} users</p>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Matrix Area */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <PermissionMatrix selectedRole={selectedRole} />
        </div>

      </div>

    </PageWrapper>
  );
}
