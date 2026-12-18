import React from 'react';
import './LoadingIndicator.css';

/**
 * Reusable LoadingIndicator supporting spinner, dots, and skeleton card/line variants.
 */
export function LoadingIndicator({
  variant = 'spinner',
  size = 'md',
  label = 'Loading live queue data...',
  fullPage = false,
  className = '',
}) {
  if (variant === 'skeleton') {
    return (
      <div className={`ql-skeleton-group ${className}`} aria-busy="true" aria-label={label}>
        <div className="ql-skeleton ql-skeleton--title" />
        <div className="ql-skeleton ql-skeleton--line" />
        <div className="ql-skeleton ql-skeleton--line ql-skeleton--short" />
      </div>
    );
  }

  return (
    <div
      className={[
        'ql-loader',
        fullPage ? 'ql-loader--full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-live="polite"
    >
      {variant === 'dots' ? (
        <div className={`ql-loader-dots ql-loader-dots--${size}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      ) : (
        <div className={`ql-loader-spinner ql-loader-spinner--${size}`} aria-hidden="true" />
      )}
      {label && <span className="ql-loader__label">{label}</span>}
    </div>
  );
}
