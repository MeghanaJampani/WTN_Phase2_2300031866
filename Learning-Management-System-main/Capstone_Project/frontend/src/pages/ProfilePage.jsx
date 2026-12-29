import { useState } from 'react';
import {
  IconCheckCircle,
  SidebarLayout,
  StatusBadge,
} from '../components';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate, getAvatarColor, getInitials, getRoleLabel } from '../utils/formatters';

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    title: user?.title || '',
    bio: user?.bio || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile(form);
      setSaved(true);
      toast.success('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SidebarLayout>
      <div className="mb-4">
        <h1 className="h3 fw-bold text-dark mb-1">My Profile</h1>
        <p className="text-muted small mb-0">
          View your account details and update your public learner information.
        </p>
      </div>

      <div className="row g-4" style={{ maxWidth: 920 }}>
        <div className="col-lg-4">
          <div className="lms-card p-4 text-center">
            <div
              className="lms-avatar mx-auto mb-3"
              style={{
                width: 76,
                height: 76,
                fontSize: '1.6rem',
                backgroundColor: getAvatarColor(user?.role),
              }}
            >
              {getInitials(user?.name)}
            </div>
            <h2 className="h5 fw-bold text-dark mb-1">{user?.name}</h2>
            <p className="small text-muted mb-2">{user?.email}</p>
            <div className="d-flex justify-content-center gap-2 mb-3">
              <StatusBadge status={user?.role} label={getRoleLabel(user?.role)} />
              <StatusBadge status={user?.status || 'ACTIVE'} />
            </div>
            <div className="border-top pt-3 small text-muted">
              Member since <strong className="text-dark">{formatDate(user?.joinedAt || new Date())}</strong>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <form onSubmit={handleSubmit} className="lms-card p-4">
            <h3 className="h6 fw-bold text-dark mb-3">Account Information</h3>

            {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}
            {saved && (
              <div className="alert alert-success py-2 px-3 small d-flex align-items-center gap-2">
                <IconCheckCircle size={15} />
                <span>Changes saved!</span>
              </div>
            )}

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-medium">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-medium">Email Address</label>
                <input
                  type="email"
                  className="form-control bg-light"
                  value={user?.email || ''}
                  disabled
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-medium">Role</label>
                <input
                  type="text"
                  className="form-control bg-light"
                  value={getRoleLabel(user?.role)}
                  disabled
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-medium">Headline / Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Full-Stack Learner"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-medium">Bio</label>
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Tell instructors and peers a little about your learning goals..."
                  value={form.bio}
                  onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                />
              </div>
            </div>

            <div className="d-flex justify-content-end mt-4">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-lms-primary rounded-pill px-4"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </SidebarLayout>
  );
}
