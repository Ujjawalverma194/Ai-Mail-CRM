import React from 'react';
import { motion } from 'framer-motion';
import './Breadcrumb.css';

/**
 * Breadcrumb component
 */
const Breadcrumb = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`breadcrumb ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Breadcrumb;
