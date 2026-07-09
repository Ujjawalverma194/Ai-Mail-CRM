import React from 'react';
import { motion } from 'framer-motion';
import './SearchBar.css';

/**
 * SearchBar component
 */
const SearchBar = ({ children, className = '', ...props }) => {
  return (
    <motion.div className={`searchbar ${className}`} {...props}>
      {children}
    </motion.div>
  );
};

export default SearchBar;
