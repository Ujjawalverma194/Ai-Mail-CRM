import React, { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(({ 
  label, 
  error, 
  helperText, 
  prefix, 
  suffix, 
  className = '', 
  id,
  ...props 
}, ref) => {
  const inputId = id || Math.random().toString(36).substr(2, 9);
  
  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <div className={`input-container ${error ? 'input-error' : ''}`}>
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input ref={ref} id={inputId} className="input-field" {...props} />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {(error || helperText) && (
        <span className={`input-hint ${error ? 'text-danger' : 'text-muted'}`}>
          {error || helperText}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
