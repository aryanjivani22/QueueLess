import React from 'react';
import './StatusBadge.css';

const VARIANT_LABELS = {
  open: 'Open',
  serving: 'Now Serving',
  waiting: 'Waiting',
  busy: 'High Wait',
  paused: 'Paused',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

/**
 * Reusable StatusBadge component for queue counters and digital token states.
 */
export function StatusBadge({
  status = 'open',
  label,
  pulse = false,
  size = 'md',
  className = '',
}) {
  const normalized = String(status).toLowerCase();
  const displayLabel = label || VARIANT_LABELS[normalized] || status;

  return (
    <span
      className={[
        'ql-badge',
        `ql-badge--${normalized}`,
        `ql-badge--${size}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={`ql-badge__dot ${pulse ? 'ql-badge__dot--pulse' : ''}`}
        aria-hidden="true"
      />
      <span>{displayLabel}</span>
    </span>
  );
}
