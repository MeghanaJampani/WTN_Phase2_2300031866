import { IconStar } from './Icons';

export function RatingStars({ value = 0, interactive = false, onChange, size = 16, showValue = false }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="d-inline-flex align-items-center gap-1">
      {stars.map((star) => {
        const filled = star <= Math.round(value);
        if (interactive) {
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange?.(star)}
              className="btn btn-link p-0 border-0 lh-1 text-secondary"
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            >
              <IconStar size={size} filled={filled} />
            </button>
          );
        }
        return <IconStar key={star} size={size} filled={filled} className="text-secondary" />;
      })}
      {showValue && (
        <span className="small fw-semibold text-dark ms-1 tabular-nums">
          {Number(value).toFixed(1)}
        </span>
      )}
    </div>
  );
}
