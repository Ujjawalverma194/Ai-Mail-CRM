import React from 'react';
import { motion } from 'framer-motion';
import './FileUpload.css';

/**
 * FileUpload component
 */
const FileUpload = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`fileupload ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default FileUpload;
