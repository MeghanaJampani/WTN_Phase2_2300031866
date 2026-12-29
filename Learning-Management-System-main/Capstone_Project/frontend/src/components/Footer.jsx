import { Link } from 'react-router-dom';
import { IconGraduation } from './Icons';

export function Footer() {
  return (
    <footer className="bg-white border-top py-4 no-print mt-auto">
      <div className="container">
        <div className="row g-3 align-items-center">
          <div className="col-md-5 d-flex align-items-center gap-2">
            <span className="lms-brand-icon" style={{ width: 32, height: 32 }}>
              <IconGraduation size={17} />
            </span>
            <div>
              <div className="fw-bold text-dark small lh-1">Learning Management System</div>
              <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                Learn New Skills. Build Your Future. — 100% Free for Students.
              </div>
            </div>
          </div>
          <div className="col-md-4 d-flex flex-wrap justify-content-md-center gap-3 small">
            <Link to="/" className="text-muted text-decoration-none">Home</Link>
            <Link to="/courses" className="text-muted text-decoration-none">Courses</Link>
            <a href="/#about" className="text-muted text-decoration-none">About Us</a>
            <Link to="/login" className="text-muted text-decoration-none">Login</Link>
            <Link to="/register" className="text-muted text-decoration-none">Sign Up</Link>
          </div>
          <div className="col-md-3 text-md-end small text-muted">
            © 2026 LearnSphere LMS
          </div>
        </div>
      </div>
    </footer>
  );
}
