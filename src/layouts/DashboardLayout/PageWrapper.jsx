import React from 'react';
import './PageWrapper.css';
import Flex from '../../components/layout/Flex';

export default function PageWrapper({ title, subtitle, actions, children }) {
  return (
    <div className="page-wrapper anim-fade-in">
      <div className="page-header-area">
        <Flex direction="column" gap="8px" className="page-titles">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </Flex>
        
        {actions && (
          <div className="page-actions">
            {actions}
          </div>
        )}
      </div>
      
      <div className="page-body">
        {children}
      </div>
    </div>
  );
}
