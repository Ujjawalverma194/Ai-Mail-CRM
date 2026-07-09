import React from 'react';
import { motion } from 'framer-motion';
import './Avatar.css';

/**
 * Avatar component
 */
const Avatar = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`avatar ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Avatar;
