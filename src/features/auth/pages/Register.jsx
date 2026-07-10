import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { authApi } from '../../../services/api/authApi';
import './Register.css'; // Will share some styles with login later, but keep separate for modularity

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { name, email, password, confirmPassword } = formData;
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      const [firstName, ...rest] = name.trim().split(' ');
      const lastName = rest.join(' ') || 'User';

      const response = await authApi.register({
        email,
        password,
        firstName,
        lastName,
      });

      const otp = response?.data?.otp;
      if (otp) {
        toast.info(`OTP for testing: ${otp}`, { position: 'top-right', autoClose: 7000 });
      }

      setIsSubmitting(false);
      toast.success('Account created successfully!', { position: 'top-right' });
      navigate('/login');
    } catch (err) {
      const message = err?.message || 'Signup failed. Please try again.';
      setError(message);
      toast.error(message, { position: 'top-right' });
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      className="auth-form-wrapper"
      initial={{ opacity: 0, y: 20 }}
      animate={error ? { opacity: 1, y: 0, x: [-10, 10, -10, 10, 0] } : { opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="auth-header">
        <h2>Create an account</h2>
        <p className="text-muted">Start optimizing your enterprise email campaigns today.</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <Input 
          label="Full Name" 
          name="name"
          type="text" 
          placeholder="John Doe" 
          value={formData.name}
          onChange={handleChange}
          prefix={<User size={16} />}
        />

        <Input 
          label="Email Address" 
          name="email"
          type="email" 
          placeholder="name@company.com" 
          value={formData.email}
          onChange={handleChange}
          prefix={<Mail size={16} />}
        />

        <div className="password-input-group">
          <Input 
            label="Password" 
            name="password"
            type={showPassword ? 'text' : 'password'} 
            placeholder="••••••••" 
            value={formData.password}
            onChange={handleChange}
            prefix={<Lock size={16} />}
          />
          <button 
            type="button" 
            className="password-toggle-btn" 
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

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

        <div className="auth-options">
          <label className="remember-me">
            <input type="checkbox" required />
            <span>I accept the Terms and Conditions</span>
          </label>
        </div>

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          loading={isSubmitting}
        >
          Create Account
        </Button>
      </form>

      <div className="auth-footer">
        <p className="text-muted">
          Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </motion.div>
  );
}
