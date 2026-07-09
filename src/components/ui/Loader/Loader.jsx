import React from 'react';
import { motion } from 'framer-motion';
import './Loader.css';

/**
 * Loader component
 */
const Loader = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`loader ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Loader;
