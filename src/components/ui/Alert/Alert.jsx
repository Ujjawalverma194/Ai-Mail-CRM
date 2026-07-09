import React from 'react';
import { motion } from 'framer-motion';
import './Alert.css';

/**
 * Alert component
 */
const Alert = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`alert ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Alert;
