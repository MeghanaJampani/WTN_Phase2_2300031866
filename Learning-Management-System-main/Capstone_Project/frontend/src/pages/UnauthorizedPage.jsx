import { Link } from 'react-router-dom';
import { IconShield } from '../components';
import { useAuth } from '../context/useAuth';
import { getDashboardPath, getRoleLabel } from '../utils/formatters';

export function UnauthorizedPage() {
  const { user } = useAuth();
  return (
    <div className="container py-5 text-center" style={{ maxWidth: 520 }}>
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{ width: 64, height: 64, background: '#fef2f2', color: '#dc2626' }}
      >
        <IconShield size={28} />
      </div>
      <h1 className="h4 fw-bold text-dark mb-2">Access Restricted</h1>
      <p className="text-muted small mb-4">
        Your current role ({user ? getRoleLabel(user.role) : 'Guest'}) does not have permission to
        view this dashboard. Sign in with an authorized account to continue.
      </p>
      <div className="d-flex justify-content-center gap-2">
        {user ? (
          <Link to={getDashboardPath(user.role)} className="btn btn-lms-primary px-4">
            Go to My Dashboard
          </Link>
        ) : (
          <Link to="/login" className="btn btn-lms-primary px-4">
            Sign In
          </Link>
        )}
        <Link to="/" className="btn btn-lms-outline px-4">
          Home
        </Link>
      </div>
    </div>
  );
}
