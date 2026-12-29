const VARIANT_MAP = {
  PUBLISHED: 'success',
  ACTIVE: 'success',
  VERIFIED: 'success',
  COMPLETED: 'success',
  GRADED: 'success',
  PASSED: 'success',
  ENROLLED: 'primary',
  STUDENT: 'primary',
  INSTRUCTOR: 'secondary',
  ADMIN: 'neutral',
  SUBMITTED: 'info',
  IN_PROGRESS: 'info',
  PENDING_REVIEW: 'warning',
  PENDING: 'warning',
  DRAFT: 'neutral',
  SUSPENDED: 'danger',
  FAILED: 'danger',
  ARCHIVED: 'neutral',
};

const LABEL_MAP = {
  PENDING_REVIEW: 'Pending Review',
  IN_PROGRESS: 'In Progress',
};

export function StatusBadge({ status, label }) {
  const key = String(status || '').toUpperCase();
  const variant = VARIANT_MAP[key] || 'neutral';
  const text = label || LABEL_MAP[key] || key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return <span className={`lms-badge lms-badge-${variant}`}>{text}</span>;
}
