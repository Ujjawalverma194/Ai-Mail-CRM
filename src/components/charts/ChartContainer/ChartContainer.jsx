import React from 'react';
import { motion } from 'framer-motion';
import './ChartContainer.css';

/**
 * ChartContainer component
 */
const ChartContainer = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`chartcontainer ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default ChartContainer;
