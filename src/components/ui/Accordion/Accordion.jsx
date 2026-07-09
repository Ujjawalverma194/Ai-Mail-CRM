import React from 'react';
import { motion } from 'framer-motion';
import './Accordion.css';

/**
 * Accordion component
 */
const Accordion = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`accordion ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Accordion;
