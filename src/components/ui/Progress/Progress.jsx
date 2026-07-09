import React from 'react';
import { motion } from 'framer-motion';
import './Progress.css';

/**
 * Progress component
 */
const Progress = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`progress ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Progress;
