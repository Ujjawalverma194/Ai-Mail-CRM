import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { KeyRound, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import './VerifyOTP.css';

export default function VerifyOTP() {
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(60);
  
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'your email';

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (otp.length < 4) {
      setError('Please enter a valid OTP code.');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('OTP Verified!', { position: 'top-right' });
      navigate('/reset-password');
    }, 1000);
  };

  const handleResend = () => {
    setCountdown(60);
    toast.info('A new OTP has been sent.', { position: 'top-right' });
  };

  return (
    <motion.div 
      className="auth-form-wrapper"
      initial={{ opacity: 0, x: 20 }}
      animate={error ? { opacity: 1, x: [-10, 10, -10, 10, 0] } : { opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="auth-header">
        <div className="auth-icon-wrapper">
          <KeyRound size={24} className="text-primary" />
        </div>
        <h2>Check your email</h2>
        <p className="text-muted">We sent a verification code to <br/><strong>{email}</strong></p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <Input 
          label="Verification Code" 
          type="text" 
          placeholder="0 0 0 0" 
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          maxLength={6}
          style={{ textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.5rem' }}
        />

        {error && <div className="auth-error-message">{error}</div>}

        <Button 
          type="submit" 
          variant="primary" 
          fullWidth 
          loading={isSubmitting}
        >
          Verify Code
        </Button>
      </form>

      <div className="auth-footer">
        <p className="text-muted">
          Didn't receive the email?{' '}
          {countdown > 0 ? (
            <span style={{ color: 'var(--text-secondary)' }}>Click to resend in 00:{countdown.toString().padStart(2, '0')}</span>
          ) : (
            <button className="auth-link link-btn" onClick={handleResend}>Click to resend</button>
          )}
        </p>
        <Link to="/login" className="auth-link back-link">
          <ArrowLeft size={16} /> Back to log in
        </Link>
      </div>
    </motion.div>
  );
}
