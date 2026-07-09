import React from 'react';
import { motion } from 'framer-motion';
import './Container.css';

/**
 * Container component
 */
const Container = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`container ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Container;
