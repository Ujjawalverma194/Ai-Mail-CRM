import React from 'react';
import { motion } from 'framer-motion';
import './ConfirmDialog.css';

/**
 * ConfirmDialog component
 */
const ConfirmDialog = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`confirmdialog ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default ConfirmDialog;
