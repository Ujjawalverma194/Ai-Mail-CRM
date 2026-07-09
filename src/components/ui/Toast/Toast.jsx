import React from 'react';
import { motion } from 'framer-motion';
import './Toast.css';

/**
 * Toast component
 */
const Toast = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`toast ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Toast;
