import React from 'react';
import { motion } from 'framer-motion';
import './TablePagination.css';

/**
 * TablePagination component
 */
const TablePagination = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tablepagination ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TablePagination;
