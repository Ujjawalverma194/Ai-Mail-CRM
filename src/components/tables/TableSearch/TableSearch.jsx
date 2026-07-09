import React from 'react';
import { motion } from 'framer-motion';
import './TableSearch.css';

/**
 * TableSearch component
 */
const TableSearch = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tablesearch ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableSearch;
