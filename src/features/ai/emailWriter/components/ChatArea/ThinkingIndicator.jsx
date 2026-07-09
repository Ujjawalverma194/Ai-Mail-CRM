import React from 'react';
import { motion } from 'framer-motion';
import './ThinkingIndicator.css';

export default function ThinkingIndicator() {
  return (
    <div className="thinking-container">
      <div className="thinking-bubble">
        <motion.div 
          className="dot"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0 }}
        />
        <motion.div 
          className="dot"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
        />
        <motion.div 
          className="dot"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
        />
      </div>
      <span className="thinking-text">AI is crafting your email...</span>
    </div>
  );
}
