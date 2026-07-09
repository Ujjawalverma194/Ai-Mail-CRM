import React from 'react';
import { motion } from 'framer-motion';
import './TimePicker.css';

/**
 * TimePicker component
 */
const TimePicker = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`timepicker ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default TimePicker;
