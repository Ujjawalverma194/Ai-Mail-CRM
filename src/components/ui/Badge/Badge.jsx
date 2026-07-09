import React from 'react';
import { motion } from 'framer-motion';
import './Badge.css';

/**
 * Badge component
 */
const Badge = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`badge ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Badge;
