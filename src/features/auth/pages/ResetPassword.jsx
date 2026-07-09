import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import './ResetPassword.css';

export default function ResetPassword() {
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.password || !formData.confirmPassword) {
      setError('Please fill in both fields.');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      toast.success('Password reset successfully!', { position: 'top-right' });
    }, 1000);
  };

  if (success) {
    return (
      <motion.div 
        className="auth-form-wrapper"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="auth-header" style={{ marginBottom: 'var(--space-24)' }}>
          <div className="auth-icon-wrapper" style={{ backgroundColor: 'var(--color-success)', color: '#fff', border: 'none' }}>
            <CheckCircle2 size={24} />
          </div>
          <h2>Password Reset</h2>
          <p className="text-muted">Your password has been successfully reset. You can now log in with your new credentials.</p>
        </div>
        <Button 
          variant="primary" 
          fullWidth 
          onClick={() => navigate('/login')}
        >
          Continue to Login
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="auth-form-wrapper"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={error ? { opacity: 1, scale: 1, x: [-10, 10, -10, 10, 0] } : { opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="auth-header">
        <h2>Set new password</h2>
        <p className="text-muted">Must be at least 8 characters long.</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <Input 
          label="New Password" 
          name="password"
          type="password" 
          placeholder="••••••••" 
          value={formData.password}
          onChange={handleChange}
          prefix={<Lock size={16} />}
        />
        
        <Input 
          label="Confirm Password" 
          name="confirmPassword"
          type="password" 
          placeholder="••••••••" 
          value={formData.confirmPassword}
          onChange={handleChange}
          prefix={<Lock size={16} />}
        />

        {error && <div className="auth-error-message">{error}</div>}

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          loading={isSubmitting}
        >
          Reset Password
        </Button>
      </form>
    </motion.div>
  );
}
