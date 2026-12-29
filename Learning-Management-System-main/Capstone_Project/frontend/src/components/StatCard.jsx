export function StatCard({ label, value, hint, icon: Icon, accent = 'primary' }) {
  const palette = {
    primary: { bg: '#eff6ff', color: '#2563eb' },
    secondary: { bg: '#f5f3ff', color: '#7c3aed' },
    success: { bg: '#ecfdf5', color: '#059669' },
    warning: { bg: '#fffbeb', color: '#d97706' },
    info: { bg: '#f0f9ff', color: '#0284c7' },
    dark: { bg: '#f1f5f9', color: '#0f172a' },
  };
  const colors = palette[accent] || palette.primary;

  return (
    <div className="lms-card p-3 p-md-4 h-100">
      <div className="d-flex align-items-start justify-content-between gap-3">
        <div>
          <div className="text-muted small fw-medium mb-1">{label}</div>
          <div className="fs-3 fw-bold text-dark lh-1 tabular-nums mb-1">{value}</div>
          {hint && <div className="text-muted" style={{ fontSize: '0.78rem' }}>{hint}</div>}
        </div>
        {Icon && (
          <div className="lms-stat-icon" style={{ backgroundColor: colors.bg, color: colors.color }}>
            <Icon size={21} />
          </div>
        )}
      </div>
    </div>
  );
}
