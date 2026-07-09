import React from 'react';
import { motion } from 'framer-motion';
import './DatePicker.css';

/**
 * DatePicker component
 */
const DatePicker = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`datepicker ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default DatePicker;
