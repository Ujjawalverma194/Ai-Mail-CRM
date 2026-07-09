import React from 'react';
import { motion } from 'framer-motion';
import './Spinner.css';

/**
 * Spinner component
 */
const Spinner = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`spinner ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Spinner;
