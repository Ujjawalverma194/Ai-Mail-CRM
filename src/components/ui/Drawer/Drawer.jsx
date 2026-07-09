import React from 'react';
import { motion } from 'framer-motion';
import './Drawer.css';

/**
 * Drawer component
 */
const Drawer = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`drawer ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Drawer;
