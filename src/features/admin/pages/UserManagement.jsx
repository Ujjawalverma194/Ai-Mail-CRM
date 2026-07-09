import React, { useState, useEffect } from 'react';
import { Plus, Download, ShieldAlert, CheckCircle, Search } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import DataTable from '../../../components/tables/DataTable';
import Button from '../../../components/ui/Button';
import Badge from '../../../components/ui/Badge';
import Input from '../../../components/ui/Input';
import { adminService } from '../services/adminService';
import UserForm from '../components/UserForm';
import { toast } from 'react-toastify';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await adminService.getUsers();
    setUsers(res);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdd = async (userData) => {
    await adminService.addUser(userData);
    toast.success('User created successfully');
    setShowAdd(false);
    fetchUsers();
  };

  const columns = [
    { key: 'name', label: 'User', render: (r) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
          {r.name.charAt(0)}
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 500 }}>{r.name}</p>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.75rem' }}>{r.email}</p>
        </div>
      </div>
    )},
    { key: 'role', label: 'Role', render: (r) => <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{r.role}</span> },
    { key: 'department', label: 'Department' },
    { key: 'status', label: 'Status', render: (r) => <Badge variant={r.status === 'Active' ? 'success' : 'neutral'}>{r.status}</Badge> },
    { key: 'mfa', label: 'MFA', render: (r) => r.mfaEnabled ? <CheckCircle size={16} color="var(--color-success)" /> : <ShieldAlert size={16} color="var(--color-warning)" /> },
    { key: 'actions', label: '', render: () => <Button variant="ghost" size="sm">Edit</Button> }
  ];

  return (
    <PageWrapper 
      title="User Management" 
      subtitle="Manage employees, access, and security policies."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="outline" iconLeft={<Download size={16}/>}>Export CSV</Button>
          <Button variant="primary" iconLeft={<Plus size={16}/>} onClick={() => setShowAdd(true)}>Add User</Button>
        </div>
      }
    >
      
      <div style={{ display: 'flex', gap: 'var(--space-12)', marginBottom: 'var(--space-20)' }}>
        <div style={{ width: '300px' }}>
          <Input placeholder="Search users by name or email..." icon={<Search size={16} />} />
        </div>
        <select style={{ padding: '0 12px', borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-input)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Sales">Sales</option>
        </select>
      </div>

      <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', padding: 'var(--space-20)' }}>
        <DataTable columns={columns} data={users} loading={loading} pagination={true} />
      </div>

      <UserForm isOpen={showAdd} onClose={() => setShowAdd(false)} onSave={handleAdd} />

    </PageWrapper>
  );
}
