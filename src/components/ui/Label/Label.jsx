import React from 'react';
import { motion } from 'framer-motion';
import './Label.css';

/**
 * Label component
 */
const Label = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`label ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Label;
