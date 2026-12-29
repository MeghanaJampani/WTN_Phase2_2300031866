import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { getAvatarColor, getDashboardPath, getInitials, getRoleLabel } from '../utils/formatters';
import { IconGraduation, IconLogOut, IconMenu, IconX } from './Icons';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    toast.info('You have been logged out.');
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="lms-navbar no-print">
      <div className="container px-3 px-lg-4">
        <div className="d-flex align-items-center justify-content-between" style={{ minHeight: '68px' }}>
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none" onClick={closeMenu}>
            <span className="lms-brand-icon">
              <IconGraduation size={20} />
            </span>
            <div>
              <div className="fw-bold text-dark lh-1" style={{ fontSize: '1.08rem', letterSpacing: '-0.02em' }}>
                LearnSphere
              </div>
              <div className="text-primary fw-medium" style={{ fontSize: '0.67rem', letterSpacing: '0.05em' }}>
                FREE LMS PLATFORM
              </div>
            </div>
          </Link>

          <nav className="d-none d-lg-flex align-items-center gap-1">
            <NavLink to="/" end className="nav-link lms-nav-link">
              Home
            </NavLink>
            <NavLink to="/courses" className="nav-link lms-nav-link">
              Courses
            </NavLink>
            <a href="/#about" className="nav-link lms-nav-link">
              About Us
            </a>
            {isAuthenticated && (
              <>
                <NavLink to={getDashboardPath(user.role)} className="nav-link lms-nav-link">
                  Dashboard
                </NavLink>
                <NavLink to="/profile" className="nav-link lms-nav-link">
                  Profile
                </NavLink>
              </>
            )}
          </nav>

          <div className="d-none d-lg-flex align-items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardPath(user.role)}
                  className="d-flex align-items-center gap-2 text-decoration-none px-2 py-1 rounded-pill bg-light border"
                >
                  <span
                    className="lms-avatar"
                    style={{ width: 30, height: 30, fontSize: '0.75rem', backgroundColor: getAvatarColor(user.role) }}
                  >
                    {getInitials(user.name)}
                  </span>
                  <div className="lh-1 pe-2">
                    <div className="fw-semibold text-dark" style={{ fontSize: '0.82rem' }}>
                      {user.name}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.68rem' }}>
                      {getRoleLabel(user.role)}
                    </div>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-sm btn-lms-outline rounded-pill d-inline-flex align-items-center gap-1 px-3 py-2"
                >
                  <IconLogOut size={15} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm btn-lms-outline rounded-pill px-4 py-2 fw-semibold">
                  Login
                </Link>
                <Link to="/register" className="btn btn-sm btn-lms-primary rounded-pill px-4 py-2">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="btn btn-sm btn-lms-outline d-lg-none p-2"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <IconX size={20} /> : <IconMenu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="d-lg-none border-top py-3">
            <div className="d-flex flex-column gap-1">
              <NavLink to="/" end className="nav-link lms-nav-link" onClick={closeMenu}>
                Home
              </NavLink>
              <NavLink to="/courses" className="nav-link lms-nav-link" onClick={closeMenu}>
                Courses
              </NavLink>
              <a href="/#about" className="nav-link lms-nav-link" onClick={closeMenu}>
                About Us
              </a>
              {isAuthenticated ? (
                <>
                  <NavLink to={getDashboardPath(user.role)} className="nav-link lms-nav-link" onClick={closeMenu}>
                    {getRoleLabel(user.role)} Dashboard
                  </NavLink>
                  <NavLink to="/enrollments" className="nav-link lms-nav-link" onClick={closeMenu}>
                    My Courses
                  </NavLink>
                  <NavLink to="/assignments" className="nav-link lms-nav-link" onClick={closeMenu}>
                    Assignments
                  </NavLink>
                  <NavLink to="/quizzes" className="nav-link lms-nav-link" onClick={closeMenu}>
                    Quizzes
                  </NavLink>
                  <NavLink to="/progress" className="nav-link lms-nav-link" onClick={closeMenu}>
                    Learning Progress
                  </NavLink>
                  <NavLink to="/certificates" className="nav-link lms-nav-link" onClick={closeMenu}>
                    Certificates
                  </NavLink>
                  <NavLink to="/profile" className="nav-link lms-nav-link" onClick={closeMenu}>
                    Profile
                  </NavLink>
                  <hr className="my-2" />
                  <div className="d-flex align-items-center justify-content-between px-2">
                    <div className="small">
                      <div className="fw-semibold text-dark">{user.name}</div>
                      <div className="text-muted">{getRoleLabel(user.role)}</div>
                    </div>
                    <button type="button" onClick={handleLogout} className="btn btn-sm btn-outline-danger rounded-pill px-3">
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="d-flex gap-2 mt-2 px-2">
                  <Link to="/login" className="btn btn-lms-outline rounded-pill flex-fill" onClick={closeMenu}>
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-lms-primary rounded-pill flex-fill" onClick={closeMenu}>
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
