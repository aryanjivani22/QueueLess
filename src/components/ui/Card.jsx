import React from 'react';
import './Card.css';

/**
 * Reusable Card container with optional header, footer, hover effect, and padding controls.
 */
export function Card({
  children,
  title,
  subtitle,
  action = null,
  footer = null,
  hoverable = false,
  padding = 'md',
  className = '',
  ...props
}) {
  return (
    <section
      className={[
        'ql-card',
        hoverable ? 'ql-card--hoverable' : '',
        `ql-card--pad-${padding}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {(title || subtitle || action) && (
        <header className="ql-card__header">
          <div>
            {title && <h3 className="ql-card__title">{title}</h3>}
            {subtitle && <p className="ql-card__subtitle">{subtitle}</p>}
          </div>
          {action && <div className="ql-card__action">{action}</div>}
        </header>
      )}

      <div className="ql-card__body">{children}</div>

      {footer && <footer className="ql-card__footer">{footer}</footer>}
    </section>
  );
}
