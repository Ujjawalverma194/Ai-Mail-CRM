import React from 'react';
import { motion } from 'framer-motion';
import './Grid.css';

/**
 * Grid component
 */
const Grid = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`grid ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Grid;
