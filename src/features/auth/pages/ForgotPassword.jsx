import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import './ForgotPassword.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('OTP sent successfully!', { position: 'top-right' });
      navigate('/verify-otp', { state: { email } });
    }, 1000);
  };

  return (
    <motion.div 
      className="auth-form-wrapper"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={error ? { opacity: 1, scale: 1, x: [-10, 10, -10, 10, 0] } : { opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="auth-header">
        <h2>Forgot password?</h2>
        <p className="text-muted">No worries, we'll send you reset instructions.</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <Input 
          label="Email Address" 
          type="email" 
          placeholder="name@company.com" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          prefix={<Mail size={16} />}
        />

        {error && <div className="auth-error-message">{error}</div>}

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          loading={isSubmitting}
        >
          Send OTP
        </Button>
      </form>

      <div className="auth-footer">
        <Link to="/login" className="auth-link back-link">
          <ArrowLeft size={16} /> Back to log in
        </Link>
      </div>
    </motion.div>
  );
}
