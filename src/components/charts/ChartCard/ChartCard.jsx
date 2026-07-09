import React from 'react';
import { motion } from 'framer-motion';
import './ChartCard.css';

/**
 * ChartCard component
 */
const ChartCard = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`chartcard ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default ChartCard;
