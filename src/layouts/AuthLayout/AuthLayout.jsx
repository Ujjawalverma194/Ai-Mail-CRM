import React from 'react';
import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import { Sparkles, ShieldCheck, Zap } from 'lucide-react';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout-container">
      <div className="auth-layout-left">
        <div className="auth-layout-left-content">
          <motion.div 
            className="auth-brand"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="brand-logo-large" />
            <h1 className="auth-heading">AI Mail Marketing CRM</h1>
          </motion.div>
          <motion.p 
            className="auth-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The world's most advanced AI-powered enterprise platform for intelligent email orchestration and deliverability.
          </motion.p>
          
          <div className="auth-features">
            <motion.div className="auth-feature-item" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <div className="feature-icon"><Sparkles size={20} color="#60a5fa" /></div>
              <span>Predictive Campaign Intelligence</span>
            </motion.div>
            <motion.div className="auth-feature-item" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <div className="feature-icon"><ShieldCheck size={20} color="#34d399" /></div>
              <span>Automated Deliverability Shield</span>
            </motion.div>
            <motion.div className="auth-feature-item" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <div className="feature-icon"><Zap size={20} color="#fbbf24" /></div>
              <span>Hyper-personalized Workflows</span>
            </motion.div>
          </div>
        </div>
        <div className="auth-mesh-bg"></div>
      </div>
      
      <div className="auth-layout-right">
        <motion.div 
          className="auth-box"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
        >
          {/* Renders login, register, etc. */}
          <Outlet /> 
        </motion.div>
      </div>
    </div>
  );
}
