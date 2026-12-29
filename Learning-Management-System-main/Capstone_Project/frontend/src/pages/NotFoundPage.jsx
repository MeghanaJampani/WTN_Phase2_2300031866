import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="container py-5 text-center" style={{ maxWidth: 520 }}>
      <div className="display-1 fw-bold text-primary mb-2">404</div>
      <h1 className="h4 fw-bold text-dark mb-2">Page not found</h1>
      <p className="text-muted small mb-4">
        The page you’re looking for doesn’t exist or may have been moved.
      </p>
      <Link to="/" className="btn btn-lms-primary px-4">
        Return Home
      </Link>
    </div>
  );
}
