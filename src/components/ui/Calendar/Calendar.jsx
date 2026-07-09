import React from 'react';
import { motion } from 'framer-motion';
import './Calendar.css';

/**
 * Calendar component
 */
const Calendar = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`calendar ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default Calendar;
