import React from 'react';
import { motion } from 'framer-motion';
import './TableToolbar.css';

/**
 * TableToolbar component
 */
const TableToolbar = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tabletoolbar ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableToolbar;
