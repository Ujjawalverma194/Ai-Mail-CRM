import React from 'react';
import { motion } from 'framer-motion';
import './Pagination.css';

/**
 * Pagination component
 */
const Pagination = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`pagination ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Pagination;
