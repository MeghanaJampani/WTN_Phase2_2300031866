import { useEffect } from 'react';
import { IconX } from './Icons';

export function ModalDialog({ open, title, subtitle, onClose, maxWidth = 600, footer, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="lms-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="lms-modal-dialog"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex align-items-start justify-content-between gap-3 px-4 py-3 border-bottom no-print">
          <div>
            <h5 className="fw-bold text-dark mb-0">{title}</h5>
            {subtitle && <div className="text-muted small mt-1">{subtitle}</div>}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-lms-outline p-1"
            onClick={onClose}
            aria-label="Close modal"
          >
            <IconX size={18} />
          </button>
        </div>
        <div className="lms-modal-body">{children}</div>
        {footer && (
          <div className="d-flex justify-content-end gap-2 px-4 py-3 border-top bg-light no-print">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
