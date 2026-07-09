import React from 'react';
import { motion } from 'framer-motion';
import './Checkbox.css';

/**
 * Checkbox component
 */
const Checkbox = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`checkbox ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Checkbox;
