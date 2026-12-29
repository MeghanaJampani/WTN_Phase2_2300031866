// Display formatting utilities

export function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num) || num <= 0) return 'FREE';
  return 'FREE';
}

export function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'U';
}

export function getAvatarColor(role = 'STUDENT') {
  switch (role) {
    case 'ADMIN':
      return '#0f172a';
    case 'INSTRUCTOR':
      return '#7c3aed';
    default:
      return '#2563eb';
  }
}

export function getRoleLabel(role) {
  switch (role) {
    case 'ADMIN':
      return 'Admin';
    case 'INSTRUCTOR':
      return 'Instructor';
    default:
      return 'Student';
  }
}

export function getDashboardPath(role) {
  switch (role) {
    case 'ADMIN':
      return '/dashboard/admin';
    case 'INSTRUCTOR':
      return '/dashboard/instructor';
    default:
      return '/dashboard/student';
  }
}

export function formatCountdown(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
