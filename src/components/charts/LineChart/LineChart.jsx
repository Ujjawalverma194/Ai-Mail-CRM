import React from 'react';
import { motion } from 'framer-motion';
import './LineChart.css';

/**
 * LineChart component
 */
const LineChart = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`linechart ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default LineChart;
