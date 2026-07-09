import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

/**
 * Card component
 */
const Card = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`card ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Card;
