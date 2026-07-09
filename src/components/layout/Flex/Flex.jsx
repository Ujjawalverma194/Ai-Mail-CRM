import React from 'react';
import './Flex.css';

const Flex = ({ children, direction = 'row', align = 'flex-start', justify = 'flex-start', gap = '16px', wrap = 'nowrap', className = '', ...props }) => {
  return (
    <div 
      className={`flex-container ${className}`} 
      style={{ flexDirection: direction, alignItems: align, justifyContent: justify, gap, flexWrap: wrap }}
      {...props}
    >
      {children}
    </div>
  );
};

export default Flex;
