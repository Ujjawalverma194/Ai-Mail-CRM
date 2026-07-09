import React from 'react';
import { motion } from 'framer-motion';
import './Section.css';

/**
 * Section component
 */
const Section = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`section ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Section;
