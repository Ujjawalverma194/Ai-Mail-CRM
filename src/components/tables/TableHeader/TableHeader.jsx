import React from 'react';
import { motion } from 'framer-motion';
import './TableHeader.css';

/**
 * TableHeader component
 */
const TableHeader = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tableheader ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableHeader;
