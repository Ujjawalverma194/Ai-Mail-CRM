import React from 'react';
import { motion } from 'framer-motion';
import './Dropdown.css';

/**
 * Dropdown component
 */
const Dropdown = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`dropdown ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Dropdown;
