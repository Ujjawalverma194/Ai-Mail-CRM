import React from 'react';
import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout-container">
      <div className="auth-layout-left">
        <div className="auth-brand">
          <div className="brand-logo" />
          <h1>AI Mailing CRM</h1>
        </div>
        <p className="auth-subtitle">The enterprise platform for intelligent email marketing.</p>
      </div>
      
      <div className="auth-layout-right">
        <motion.div 
          className="auth-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Renders login, register, etc. */}
          <Outlet /> 
        </motion.div>
      </div>
    </div>
  );
}
