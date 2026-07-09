import React from 'react';
import { motion } from 'framer-motion';
import './TableFilters.css';

/**
 * TableFilters component
 */
const TableFilters = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tablefilters ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableFilters;
