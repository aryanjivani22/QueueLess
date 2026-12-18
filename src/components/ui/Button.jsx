import React from 'react';
import './Button.css';

/**
 * Reusable Button component supporting variants, sizes, icons, and loading state.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  ...props
}) {
  const classes = [
    'ql-btn',
    `ql-btn--${variant}`,
    `ql-btn--${size}`,
    fullWidth ? 'ql-btn--full' : '',
    loading ? 'ql-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="ql-btn__spinner" aria-hidden="true" />}
      {!loading && leftIcon && <span className="ql-btn__icon">{leftIcon}</span>}
      <span>{children}</span>
      {!loading && rightIcon && <span className="ql-btn__icon">{rightIcon}</span>}
    </button>
  );
}
