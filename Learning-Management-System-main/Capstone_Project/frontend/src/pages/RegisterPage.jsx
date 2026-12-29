import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { validateRegisterForm } from '../utils/validators';
import { getDashboardPath } from '../utils/formatters';
import { IconCheckCircle, IconGraduation } from '../components';

export function RegisterPage() {
  const { register, loading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'STUDENT',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateRegisterForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    try {
      const user = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });
      toast.success(`Account created! Welcome to LearnSphere, ${user.name}.`);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err) {
      setServerError(err.message || 'Registration failed.');
    }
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
                        Start building career-ready skills today.
                      </h2>
                      <p className="text-white-50 small mb-4" style={{ lineHeight: 1.65 }}>
                        Choose a Student account to enroll in courses and earn certificates, or an
                        Instructor account to author and publish courses.
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 small">
                        <li className="d-flex align-items-center gap-2">
                          <IconCheckCircle size={16} className="text-info" />
                          <span>100% free course enrollment — no fees ever</span>
                        </li>
                        <li className="d-flex align-items-center gap-2">
                          <IconCheckCircle size={16} className="text-info" />
                          <span>Instant progress tracking & quiz feedback</span>
                        </li>
                        <li className="d-flex align-items-center gap-2">
                          <IconCheckCircle size={16} className="text-info" />
                          <span>Free printable verified certificates</span>
                        </li>
                      </ul>
                    </div>
                    <div className="small text-white-50 pt-4 border-top border-white border-opacity-25">
                      Admin accounts are provisioned internally via the Admin Console.
                    </div>
                  </div>
                </div>

                <div className="col-lg-7 p-2 p-md-4">
                  <div className="mb-4">
                    <h1 className="h3 fw-bold text-dark mb-1">Create your account</h1>
                    <p className="text-muted small mb-0">
                      Already registered?{' '}
                      <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                        Sign in here
                      </Link>
                    </p>
                  </div>

                  {serverError && (
                    <div className="alert alert-danger py-2 px-3 small" role="alert">
                      {serverError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="reg-name" className="form-label fw-medium small">
                          Full Name
                        </label>
                        <input
                          id="reg-name"
                          name="name"
                          type="text"
                          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                          placeholder="e.g. Ananya Sharma"
                          value={form.name}
                          onChange={handleChange}
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="reg-role" className="form-label fw-medium small">
                          Account Role
                        </label>
                        <select
                          id="reg-role"
                          name="role"
                          className={`form-select ${errors.role ? 'is-invalid' : ''}`}
                          value={form.role}
                          onChange={handleChange}
                        >
                          <option value="STUDENT">Student (Learner)</option>
                          <option value="INSTRUCTOR">Instructor (Course Creator)</option>
                        </select>
                        {errors.role && <div className="invalid-feedback">{errors.role}</div>}
                      </div>

                      <div className="col-12">
                        <label htmlFor="reg-email" className="form-label fw-medium small">
                          Email Address
                        </label>
                        <input
                          id="reg-email"
                          name="email"
                          type="email"
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="reg-password" className="form-label fw-medium small">
                          Password
                        </label>
                        <input
                          id="reg-password"
                          name="password"
                          type="password"
                          className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                          placeholder="Min 8 chars, 1 uppercase, 1 number"
                          value={form.password}
                          onChange={handleChange}
                        />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="reg-confirm" className="form-label fw-medium small">
                          Confirm Password
                        </label>
                        <input
                          id="reg-confirm"
                          name="confirmPassword"
                          type="password"
                          className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                          placeholder="Re-enter password"
                          value={form.confirmPassword}
                          onChange={handleChange}
                        />
                        {errors.confirmPassword && (
                          <div className="invalid-feedback">{errors.confirmPassword}</div>
                        )}
                      </div>

                      <div className="col-12">
                        <div className="form-check">
                          <input
                            id="reg-terms"
                            name="agreeTerms"
                            type="checkbox"
                            className={`form-check-input ${errors.agreeTerms ? 'is-invalid' : ''}`}
                            checked={form.agreeTerms}
                            onChange={handleChange}
                          />
                          <label htmlFor="reg-terms" className="form-check-label small text-muted">
                            I agree to the LearnSphere Terms of Use and understand this demo uses
                            local mock storage.
                          </label>
                          {errors.agreeTerms && (
                            <div className="invalid-feedback d-block">{errors.agreeTerms}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-lms-primary rounded-pill w-100 py-2 mt-4"
                      disabled={loading}
                    >
                      {loading ? 'Creating account...' : 'Sign Up'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
