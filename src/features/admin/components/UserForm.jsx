import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { roles } from '../../../constants/roles';

export default function UserForm({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: 'Marketing',
    role: roles.MARKETING_MANAGER,
    team: 'Global Marketing'
  });

  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => setFormData(p => ({...p, [e.target.name]: e.target.value}));

  const handleSubmit = async () => {
    setSaving(true);
    await onSave({
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      department: formData.department,
      role: formData.role
    });
    setSaving(false);
  };

  return (
    <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '400px', backgroundColor: 'var(--bg-surface)', borderLeft: '1px solid var(--border-divider)', boxShadow: 'var(--shadow-lg)', zIndex: 100, display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Add New User</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
      </div>

      <div style={{ padding: 'var(--space-24)', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)' }}>
          <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Jane" />
          <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" />
        </div>

        <Input label="Email Address" name="email" value={formData.email} onChange={handleChange} placeholder="jane@company.com" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Role</label>
          <select name="role" value={formData.role} onChange={handleChange} style={{ padding: '10px 12px', borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-input)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
            <option value={roles.ADMIN}>Admin</option>
            <option value={roles.MARKETING_MANAGER}>Marketing Manager</option>
            <option value={roles.SALES_EXECUTIVE}>Sales Executive</option>
            <option value={roles.SUPPORT_AGENT}>Support Agent</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Department</label>
          <select name="department" value={formData.department} onChange={handleChange} style={{ padding: '10px 12px', borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-input)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Support">Support</option>
            <option value="IT">IT</option>
          </select>
        </div>

      </div>

      <div style={{ padding: 'var(--space-20)', borderTop: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-12)' }}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" iconLeft={<Save size={16}/>} onClick={handleSubmit} loading={saving}>Add User</Button>
      </div>

    </div>
  );
}
