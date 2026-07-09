import React from 'react';
import { motion } from 'framer-motion';
import './Skeleton.css';

/**
 * Skeleton component
 */
const Skeleton = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`skeleton ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Skeleton;
