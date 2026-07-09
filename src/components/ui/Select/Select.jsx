import React from 'react';
import { motion } from 'framer-motion';
import './Select.css';

/**
 * Select component
 */
const Select = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`select ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Select;
