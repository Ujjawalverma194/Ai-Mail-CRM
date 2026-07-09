import React from 'react';
import { motion } from 'framer-motion';
import './TableRow.css';

/**
 * TableRow component
 */
const TableRow = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tablerow ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableRow;
