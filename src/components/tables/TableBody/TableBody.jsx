import React from 'react';
import { motion } from 'framer-motion';
import './TableBody.css';

/**
 * TableBody component
 */
const TableBody = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tablebody ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TableBody;
