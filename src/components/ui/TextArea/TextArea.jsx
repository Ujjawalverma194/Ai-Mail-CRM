import React from 'react';
import { motion } from 'framer-motion';
import './TextArea.css';

/**
 * TextArea component
 */
const TextArea = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`textarea ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TextArea;
