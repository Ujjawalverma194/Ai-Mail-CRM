import React from 'react';
import { motion } from 'framer-motion';
import './PageHeader.css';

/**
 * PageHeader component
 */
const PageHeader = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`pageheader ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default PageHeader;
