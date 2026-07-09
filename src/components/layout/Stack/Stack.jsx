import React from 'react';
import { motion } from 'framer-motion';
import './Stack.css';

/**
 * Stack component
 */
const Stack = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`stack ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Stack;
