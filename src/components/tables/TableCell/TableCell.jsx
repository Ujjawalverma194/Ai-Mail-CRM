import React from 'react';
import { motion } from 'framer-motion';
import './TableCell.css';

/**
 * TableCell component
 */
const TableCell = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tablecell ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableCell;
