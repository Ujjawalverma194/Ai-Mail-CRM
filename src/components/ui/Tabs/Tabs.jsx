import React from 'react';
import { motion } from 'framer-motion';
import './Tabs.css';

/**
 * Tabs component
 */
const Tabs = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tabs ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Tabs;
