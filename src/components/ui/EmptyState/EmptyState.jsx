import React from 'react';
import { motion } from 'framer-motion';
import './EmptyState.css';

/**
 * EmptyState component
 */
const EmptyState = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`emptystate ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default EmptyState;
