import React from 'react';
import { motion } from 'framer-motion';
import './Divider.css';

/**
 * Divider component
 */
const Divider = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`divider ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Divider;
