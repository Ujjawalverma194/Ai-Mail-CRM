import React from 'react';
import { motion } from 'framer-motion';
import './TableEmptyState.css';

/**
 * TableEmptyState component
 */
const TableEmptyState = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tableemptystate ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableEmptyState;
