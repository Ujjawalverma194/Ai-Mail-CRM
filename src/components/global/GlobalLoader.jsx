import React from 'react';
import { motion } from 'framer-motion';

export default function GlobalLoader() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--surface, #FFFFFF)',
      zIndex: 9999
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        style={{
          width: 40,
          height: 40,
          border: '4px solid var(--border-light, #F1F5F9)',
          borderTopColor: 'var(--primary, #4F46E5)',
          borderRadius: '50%'
        }}
      />
    </div>
  );
}
