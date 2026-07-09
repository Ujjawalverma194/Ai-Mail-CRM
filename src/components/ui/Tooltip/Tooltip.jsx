import React from 'react';
import { motion } from 'framer-motion';
import './Tooltip.css';

/**
 * Tooltip component
 */
const Tooltip = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`tooltip ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Tooltip;
