import React from 'react';
import { motion } from 'framer-motion';
import './Switch.css';

/**
 * Switch component
 */
const Switch = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`switch ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Switch;
