import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { useAuth } from '../../../context/AuthContext';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    const res = await login(email, password);
    
    if (res.success) {
      toast.success('Successfully logged in!', { position: 'top-right' });
      navigate('/dashboard');
    } else {
      setError(res.error || 'Invalid credentials');
      toast.error('Login failed. Please try again.', { position: 'top-right' });
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      className="auth-form-wrapper"
      initial={{ opacity: 0, x: 20 }}
      animate={error ? { opacity: 1, x: [-10, 10, -10, 10, 0] } : { opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="auth-header">
        <h2>Welcome back</h2>
        <p className="text-muted">Enter your details to access your dashboard.</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <Input 
          label="Email Address" 
          type="email" 
          placeholder="name@company.com" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          prefix={<Mail size={16} />}
          error={error && !email ? 'Required' : ''}
        />

        <div className="password-input-group">
          <Input 
            label="Password" 
            type={showPassword ? 'text' : 'password'} 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            prefix={<Lock size={16} />}
            error={error && !password ? 'Required' : ''}
          />
          <button 
            type="button" 
            className="password-toggle-btn" 
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {error && <div className="auth-error-message">{error}</div>}

        <div className="auth-options">
          <label className="remember-me">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="auth-link">Forgot password?</Link>
        </div>

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          loading={isSubmitting}
        >
          Sign In
        </Button>
      </form>

      <div className="auth-footer">
        <p className="text-muted">
          Don't have an account? <Link to="/register" className="auth-link">Sign up</Link>
        </p>
      </div>
    </motion.div>
  );
}
