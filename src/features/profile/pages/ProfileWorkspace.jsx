import React, { useState } from 'react';
import { User, Mail, Shield, Key, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { useAuth } from '../../../context/AuthContext';
import './ProfileWorkspace.css';

export default function ProfileWorkspace() {
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || 'John',
    lastName: user?.lastName || 'Doe',
    email: user?.email || 'john.doe@example.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      toast.success('Profile updated successfully');
      setSaving(false);
    }, 1000);
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    setPasswordSaving(true);
    setTimeout(() => {
      toast.success('Password updated successfully');
      setPasswordSaving(false);
      setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
    }, 1000);
  };

  return (
    <PageWrapper
      title="My Profile"
      subtitle="Manage your personal information and security settings."
    >
      <div className="profile-grid">
        <div className="profile-column">
          <form className="profile-card" onSubmit={handleUpdateProfile}>
            <div className="profile-card-header">
              <div className="profile-avatar-large">
                <span>{formData.firstName.charAt(0)}{formData.lastName.charAt(0)}</span>
              </div>
              <div>
                <h3 className="profile-name">{formData.firstName} {formData.lastName}</h3>
                <p className="profile-role">{user?.role || 'Administrator'}</p>
              </div>
            </div>
            
            <div className="profile-card-body">
              <h4>Personal Information</h4>
              <div className="form-group-row">
                <Input 
                  label="First Name" 
                  name="firstName" 
                  value={formData.firstName} 
                  onChange={handleChange} 
                  icon={<User size={16} />}
                  required 
                />
                <Input 
                  label="Last Name" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleChange} 
                  icon={<User size={16} />}
                  required 
                />
              </div>
              <Input 
                label="Email Address" 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                icon={<Mail size={16} />}
                required 
              />
            </div>
            
            <div className="profile-card-footer">
              <Button type="submit" variant="primary" loading={saving} iconLeft={<Check size={16} />}>
                Save Changes
              </Button>
            </div>
          </form>
        </div>

        <div className="profile-column">
          <form className="profile-card" onSubmit={handleUpdatePassword}>
            <div className="profile-card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-16)' }}>
                <Shield size={20} className="text-primary" />
                <h4 style={{ margin: 0 }}>Security Settings</h4>
              </div>
              <p className="text-muted" style={{ marginBottom: 'var(--space-24)', fontSize: '0.875rem' }}>
                Ensure your account is using a long, random password to stay secure.
              </p>
              
              <Input 
                label="Current Password" 
                type="password" 
                name="currentPassword" 
                value={formData.currentPassword} 
                onChange={handleChange} 
                icon={<Key size={16} />}
                required 
              />
              <Input 
                label="New Password" 
                type="password" 
                name="newPassword" 
                value={formData.newPassword} 
                onChange={handleChange} 
                icon={<Key size={16} />}
                required 
              />
              <Input 
                label="Confirm Password" 
                type="password" 
                name="confirmPassword" 
                value={formData.confirmPassword} 
                onChange={handleChange} 
                icon={<Key size={16} />}
                required 
              />
            </div>
            
            <div className="profile-card-footer">
              <Button type="submit" variant="secondary" loading={passwordSaving}>
                Update Password
              </Button>
            </div>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
}
