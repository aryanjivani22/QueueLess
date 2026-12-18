import React, { useId } from 'react';
import './Input.css';

/**
 * Reusable Input field supporting labels, icons, helper text, error states, and select/textarea modes.
 */
export function Input({
  label,
  helperText,
  error,
  leftIcon = null,
  rightElement = null,
  as = 'input',
  className = '',
  id,
  children,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const Component = as;

  return (
    <div className={`ql-field ${error ? 'ql-field--error' : ''} ${className}`}>
      {label && (
        <label className="ql-field__label" htmlFor={inputId}>
          {label}
          {props.required && <span className="ql-field__required">*</span>}
        </label>
      )}

      <div className="ql-field__control">
        {leftIcon && <span className="ql-field__icon">{leftIcon}</span>}

        <Component
          id={inputId}
          className={[
            'ql-field__input',
            leftIcon ? 'ql-field__input--with-icon' : '',
            rightElement ? 'ql-field__input--with-right' : '',
            as === 'textarea' ? 'ql-field__textarea' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        >
          {children}
        </Component>

        {rightElement && <span className="ql-field__right">{rightElement}</span>}
      </div>

      {(error || helperText) && (
        <p className={`ql-field__hint ${error ? 'ql-field__hint--error' : ''}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}
