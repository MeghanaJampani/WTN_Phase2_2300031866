import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { validateLoginForm } from '../utils/validators';
import { getDashboardPath } from '../utils/formatters';
import { IconCheckCircle, IconGraduation } from '../components';

const DEMO_ACCOUNTS = [
  { label: 'Student', email: 'student@learnsphere.demo', password: 'Password123', badge: 'primary' },
  { label: 'Instructor', email: 'instructor@learnsphere.demo', password: 'Password123', badge: 'secondary' },
  { label: 'Admin', email: 'admin@learnsphere.demo', password: 'Password123', badge: 'dark' },
];

export function LoginPage() {
  const { login, loading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) setServerError('');
  };

  const performLogin = async (credentials) => {
    setServerError('');
    try {
      const loggedInUser = await login(credentials);
      toast.success(`Welcome back, ${loggedInUser.name}!`);
      const next = location.state?.from || getDashboardPath(loggedInUser.role);
      navigate(next, { replace: true });
    } catch (err) {
      setServerError(err.message || 'Sign in failed.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateLoginForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    await performLogin({ email: form.email, password: form.password });
  };

  const handleDemoLogin = async (account) => {
    setForm({ email: account.email, password: account.password, remember: true });
    setErrors({});
    await performLogin({ email: account.email, password: account.password });
  };

  return (
    <div className="lms-auth-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="lms-card p-3 p-md-4 shadow-sm">
              <div className="row g-4 align-items-stretch">
                <div className="col-lg-5 d-none d-lg-flex">
                  <div className="lms-auth-aside p-4 p-xl-5 d-flex flex-column justify-content-between w-100">
                    <div>
                      <div className="d-inline-flex align-items-center gap-2 mb-4">
                        <span className="lms-brand-icon bg-white bg-opacity-25">
                          <IconGraduation size={20} />
                        </span>
                        <span className="fw-bold fs-5">LearnSphere LMS</span>
                      </div>
                      <h2 className="fw-bold mb-3" style={{ lineHeight: 1.25 }}>
                        Continue your learning journey.
                      </h2>
                      <p className="text-white-50 small mb-4" style={{ lineHeight: 1.65 }}>
                        Access interactive lessons, submit assignments, track quiz mastery, and
                        earn verified certificates from one clean workspace.
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 small">
                        <li className="d-flex align-items-center gap-2">
                          <IconCheckCircle size={16} className="text-info" />
                          <span>Role-specific Student, Instructor & Admin portals</span>
                        </li>
                        <li className="d-flex align-items-center gap-2">
                          <IconCheckCircle size={16} className="text-info" />
                          <span>Interactive mock data persisted in local storage</span>
                        </li>
                        <li className="d-flex align-items-center gap-2">
                          <IconCheckCircle size={16} className="text-info" />
                          <span>Clean Axios layer ready for Spring Boot</span>
                        </li>
                      </ul>
                    </div>
                    <div className="pt-4 border-top border-white border-opacity-25 small text-white-50">
                      Demo password for all seeded accounts:{' '}
                      <code className="text-white">Password123</code>
                    </div>
                  </div>
                </div>

                <div className="col-lg-7 p-2 p-md-4">
                  <div className="mb-4">
                    <h1 className="h3 fw-bold text-dark mb-1">Login to LearnSphere</h1>
                    <p className="text-muted small mb-0">
                      New to our platform?{' '}
                      <Link to="/register" className="text-primary fw-semibold text-decoration-none">
                        Sign Up Free
                      </Link>
                    </p>
                  </div>

                  {serverError && (
                    <div className="alert alert-danger py-2 px-3 small" role="alert">
                      {serverError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                      <label htmlFor="login-email" className="form-label fw-medium small">
                        Email Address
                      </label>
                      <input
                        id="login-email"
                        name="email"
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    <div className="mb-3">
                      <label htmlFor="login-password" className="form-label fw-medium small">
                        Password
                      </label>
                      <input
                        id="login-password"
                        name="password"
                        type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                      />
                      {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div className="form-check">
                        <input
                          id="remember-me"
                          name="remember"
                          type="checkbox"
                          className="form-check-input"
                          checked={form.remember}
                          onChange={handleChange}
                        />
                        <label htmlFor="remember-me" className="form-check-label small text-muted">
                          Keep me signed in
                        </label>
                      </div>
                      <span className="small text-muted">Mock Auth Enabled</span>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-lms-primary rounded-pill w-100 py-2"
                      disabled={loading}
                    >
                      {loading ? 'Logging in...' : 'Login'}
                    </button>
                  </form>

                  <div className="mt-4 pt-4 border-top">
                    <div className="small fw-semibold text-dark mb-2">
                      Quick Demo Login (One Click)
                    </div>
                    <div className="row g-2">
                      {DEMO_ACCOUNTS.map((acc) => (
                        <div key={acc.label} className="col-sm-4">
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => handleDemoLogin(acc)}
                            className="btn btn-sm btn-lms-outline w-100 py-2 d-flex flex-column align-items-center"
                          >
                            <span className="fw-semibold text-dark">{acc.label}</span>
                            <span className="text-muted" style={{ fontSize: '0.68rem' }}>
                              Try {acc.label} View
                            </span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
