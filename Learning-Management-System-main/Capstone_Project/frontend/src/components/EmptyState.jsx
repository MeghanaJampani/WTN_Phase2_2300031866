import { Link } from 'react-router-dom';
import { IconBook } from './Icons';

export function EmptyState({ title, description, actionLabel, actionTo, onAction, icon: Icon = IconBook }) {
  return (
    <div className="lms-card p-5 text-center">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{ width: 56, height: 56, background: '#eff6ff', color: '#2563eb' }}
      >
        <Icon size={24} />
      </div>
      <h4 className="h6 fw-bold text-dark mb-1">{title}</h4>
      <p className="text-muted small mx-auto mb-3" style={{ maxWidth: 420 }}>
        {description}
      </p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-sm btn-lms-primary px-4">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button type="button" onClick={onAction} className="btn btn-sm btn-lms-primary px-4">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
