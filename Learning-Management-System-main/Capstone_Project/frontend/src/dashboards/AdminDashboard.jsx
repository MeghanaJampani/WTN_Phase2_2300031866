import { useEffect, useState } from 'react';
import {
  IconAward,
  IconBook,
  IconRefresh,
  IconTrash,
  IconTrendingUp,
  IconUsers,
  LoadingSpinner,
  SidebarLayout,
  StatCard,
  StatusBadge,
} from '../components';
import { adminService, courseService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate, formatDateTime } from '../utils/formatters';

export function AdminDashboard() {
  const { user } = useAuth();
  const toast = useToast();

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [logs, setLogs] = useState([]);
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [s, u, c, l] = await Promise.all([
        adminService.getPlatformStats(),
        adminService.getUsers(),
        courseService.getAllCourses({ status: 'ALL' }),
        adminService.getActivityLogs(),
      ]);
      setStats(s);
      setUsers(u);
      setCourses(c);
      setLogs(l);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRoleChange = async (userId, nextRole) => {
    try {
      await adminService.updateUserRole(userId, nextRole, user.name);
      toast.success(`Updated role to ${nextRole}.`);
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await adminService.toggleUserStatus(userId, user.name);
      toast.info('User status updated.');
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleApproveCourse = async (courseId) => {
    await courseService.updateCourse(courseId, { status: 'PUBLISHED' }, user.name);
    toast.success('Course approved and published!');
    loadData();
  };

  const handleDeleteCourse = async (course) => {
    if (!window.confirm(`Permanently delete "${course.title}"?`)) return;
    await courseService.deleteCourse(course.id, user.name);
    toast.info('Course removed from catalog.');
    loadData();
  };

  const handleResetDemo = async () => {
    if (!window.confirm('Reset all local mock data back to the initial demo state?')) return;
    await adminService.resetDemoData();
    toast.success('Mock data restored to defaults.');
    loadData();
  };

  if (loading || !stats) {
    return (
      <SidebarLayout>
        <LoadingSpinner label="Loading admin console..." />
      </SidebarLayout>
    );
  }

  const filteredUsers =
    roleFilter === 'ALL' ? users : users.filter((u) => u.role === roleFilter);

  const categoryEntries = Object.entries(stats.categoryBreakdown || {}).sort((a, b) => b[1] - a[1]);
  const maxEnroll = Math.max(1, ...categoryEntries.map(([, val]) => val));

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <span className="lms-badge lms-badge-neutral mb-2">Admin Dashboard</span>
          <h1 className="h3 fw-bold text-dark mb-1">Platform Administration</h1>
          <p className="text-muted small mb-0">
            Oversee users, approve courses, monitor enrollment analytics, and audit activity.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetDemo}
          className="btn btn-sm btn-lms-outline d-inline-flex align-items-center gap-1"
        >
          <IconRefresh size={15} />
          <span>Reset Mock Data</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Total Users"
            value={stats.totalUsers}
            hint={`${stats.totalStudents} students • ${stats.totalInstructors} instructors`}
            icon={IconUsers}
            accent="primary"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Courses"
            value={stats.totalCourses}
            hint={`${stats.pendingCourses} pending review`}
            icon={IconBook}
            accent="secondary"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Certificates Issued"
            value={stats.certificatesIssued}
            hint={`Avg rating: ${stats.avgRating}/5`}
            icon={IconAward}
            accent="success"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Total Enrollments"
            value={stats.totalEnrollments.toLocaleString()}
            hint="All courses are FREE"
            icon={IconTrendingUp}
            accent="info"
          />
        </div>
      </div>

      {/* Analytics + Logs */}
      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="lms-card p-4 h-100">
            <h2 className="h6 fw-bold text-dark mb-3">Enrollments by Category</h2>
            <div className="d-flex flex-column gap-3">
              {categoryEntries.map(([category, count]) => (
                <div key={category}>
                  <div className="d-flex justify-content-between small mb-1">
                    <span className="fw-medium text-dark">{category}</span>
                    <span className="text-muted tabular-nums">{count.toLocaleString()} learners</span>
                  </div>
                  <div className="lms-bar-track">
                    <div
                      className="lms-bar-fill"
                      style={{ width: `${Math.round((count / maxEnroll) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="lms-card p-4 h-100">
            <h2 className="h6 fw-bold text-dark mb-3">Recent Platform Activity</h2>
            <div className="d-flex flex-column gap-2" style={{ maxHeight: 270, overflowY: 'auto' }}>
              {logs.slice(0, 8).map((log) => (
                <div key={log.id} className="p-2 px-3 bg-light border rounded-3 small">
                  <div className="text-dark">
                    <strong>{log.actor}</strong> — {log.action}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                    {formatDateTime(log.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Course Moderation Table */}
      <div className="lms-card overflow-hidden mb-4">
        <div className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom">
          <h2 className="h6 fw-bold text-dark mb-0">Course Moderation</h2>
          <span className="small text-muted">{stats.pendingCourses} awaiting approval</span>
        </div>
        <div className="table-responsive">
          <table className="table lms-table mb-0">
            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Access</th>
                <th>Learners</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="fw-semibold text-dark">{c.title}</div>
                    <div className="small text-muted">{c.category} • {c.level}</div>
                  </td>
                  <td className="small text-muted">{c.instructorName}</td>
                  <td><span className="lms-badge lms-badge-primary">FREE</span></td>
                  <td className="small tabular-nums">{c.enrolledCount || 0}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-2">
                      {c.status !== 'PUBLISHED' && (
                        <button
                          type="button"
                          onClick={() => handleApproveCourse(c.id)}
                          className="btn btn-sm btn-success"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteCourse(c)}
                        className="btn btn-sm btn-outline-danger p-1 px-2"
                        aria-label="Delete course"
                      >
                        <IconTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Management Table */}
      <div className="lms-card overflow-hidden">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 border-bottom">
          <h2 className="h6 fw-bold text-dark mb-0">User Management</h2>
          <select
            className="form-select form-select-sm"
            style={{ width: 170 }}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            aria-label="Filter users by role"
          >
            <option value="ALL">All Roles</option>
            <option value="STUDENT">Students</option>
            <option value="INSTRUCTOR">Instructors</option>
            <option value="ADMIN">Admins</option>
          </select>
        </div>
        <div className="table-responsive">
          <table className="table lms-table mb-0">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="fw-semibold text-dark">{u.name}</div>
                    <div className="small text-muted">{u.email}</div>
                  </td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      style={{ width: 130 }}
                      value={u.role}
                      disabled={u.id === user.id}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      aria-label={`Change role for ${u.name}`}
                    >
                      <option value="STUDENT">Student</option>
                      <option value="INSTRUCTOR">Instructor</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </td>
                  <td className="small text-muted">{formatDate(u.joinedAt)}</td>
                  <td><StatusBadge status={u.status} /></td>
                  <td className="text-end">
                    <button
                      type="button"
                      disabled={u.id === user.id}
                      onClick={() => handleToggleStatus(u.id)}
                      className={`btn btn-sm ${
                        u.status === 'ACTIVE' ? 'btn-outline-danger' : 'btn-outline-success'
                      }`}
                    >
                      {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SidebarLayout>
  );
}
