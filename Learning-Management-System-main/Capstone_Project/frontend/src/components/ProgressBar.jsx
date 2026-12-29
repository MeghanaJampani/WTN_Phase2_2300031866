export function ProgressBar({ value = 0, label, showPercent = true, color = '#2563eb', height = 8 }) {
  const clamped = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
  return (
    <div>
      {(label || showPercent) && (
        <div className="d-flex justify-content-between align-items-center mb-1 small">
          <span className="text-muted">{label}</span>
          {showPercent && <span className="fw-semibold text-dark tabular-nums">{clamped}%</span>}
        </div>
      )}
      <div
        className="lms-progress"
        style={{ height }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="lms-progress-bar"
          style={{
            width: `${clamped}%`,
            backgroundColor: clamped === 100 ? '#059669' : color,
          }}
        />
      </div>
    </div>
  );
}
