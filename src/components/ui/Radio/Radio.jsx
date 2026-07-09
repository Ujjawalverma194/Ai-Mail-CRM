import React from 'react';
import { motion } from 'framer-motion';
import './Radio.css';

/**
 * Radio component
 */
const Radio = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`radio ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Radio;
