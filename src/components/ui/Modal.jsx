import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './Modal.css';

/**
 * Reusable accessible Modal dialog with backdrop click and Escape key handling.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer = null,
  size = 'md',
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="ql-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'ql-modal-title' : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={`ql-modal ql-modal--${size} ql-fade-in`}>
        <header className="ql-modal__header">
          <div>
            {title && (
              <h2 id="ql-modal-title" className="ql-modal__title">
                {title}
              </h2>
            )}
            {subtitle && <p className="ql-modal__subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="ql-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </header>

        <div className="ql-modal__body">{children}</div>

        {footer && <footer className="ql-modal__footer">{footer}</footer>}
      </div>
    </div>
  );
}
