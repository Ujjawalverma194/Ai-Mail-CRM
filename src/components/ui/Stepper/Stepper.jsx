import React from 'react';
import { motion } from 'framer-motion';
import './Stepper.css';

/**
 * Stepper component
 */
const Stepper = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`stepper ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Stepper;
