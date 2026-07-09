import React from 'react';
import { motion } from 'framer-motion';
import './PieChart.css';

/**
 * PieChart component
 */
const PieChart = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`piechart ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default PieChart;
