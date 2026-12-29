import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IconBook,
  IconClipboard,
  IconEdit,
  IconMessage,
  IconPlus,
  IconStar,
  IconTrash,
  IconUsers,
  LoadingSpinner,
  ModalDialog,
  SidebarLayout,
  StatCard,
  StatusBadge,
} from '../components';
import {
  COURSE_CATEGORIES,
  COURSE_LEVELS,
  assignmentService,
  courseService,
  feedbackService,
} from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { validateCourseForm } from '../utils/validators';

const emptyCourse = {
  title: '',
  description: '',
  category: 'Backend',
  level: 'Intermediate',
  duration: '12 hours',
  status: 'PUBLISHED',
};

export function InstructorDashboard() {
  const { user } = useAuth();
  const toast = useToast();

  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyCourse);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [allCourses, asgList, fbList] = await Promise.all([
        courseService.getAllCourses({ status: 'ALL' }),
        assignmentService.getAssignments(),
        feedbackService.getFeedback(),
      ]);
      const owned =
        user.role === 'ADMIN'
          ? allCourses
          : allCourses.filter((c) => c.instructorId === user.id);
      setCourses(owned.length > 0 ? owned : allCourses);
      setAssignments(asgList);
      setFeedback(fbList);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyCourse);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditingId(course.id);
    setForm({
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      duration: course.duration,
      status: course.status,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validateCourseForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await courseService.updateCourse(editingId, form, user.name);
        toast.success('Course updated successfully!');
      } else {
        await courseService.createCourse(form, user);
        toast.success('New course created!');
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (course) => {
    if (!window.confirm(`Delete "${course.title}"? This removes it from the catalog.`)) return;
    await courseService.deleteCourse(course.id, user.name);
    toast.info(`Deleted "${course.title}".`);
    loadData();
  };

  const totalStudents = courses.reduce((sum, c) => sum + (c.enrolledCount || 0), 0);
  const avgRating = courses.length
    ? (courses.reduce((sum, c) => sum + Number(c.rating || 0), 0) / courses.length).toFixed(1)
    : '—';
  const pendingGrading = assignments.reduce(
    (sum, a) => sum + (a.submissions || []).filter((s) => s.status === 'SUBMITTED').length,
    0
  );

  if (loading) {
    return (
      <SidebarLayout>
        <LoadingSpinner label="Loading instructor studio..." />
      </SidebarLayout>
    );
  }

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <span className="lms-badge lms-badge-secondary mb-2">Instructor Dashboard</span>
          <h1 className="h3 fw-bold text-dark mb-1">Instructor Studio</h1>
          <p className="text-muted small mb-0">
            Manage courses, publish learning materials, review submissions, and track feedback.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="btn btn-sm btn-lms-primary d-inline-flex align-items-center gap-1 px-3 py-2"
        >
          <IconPlus size={16} />
          <span>Create Course</span>
        </button>
      </div>

      {/* KPIs */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Managed Courses"
            value={courses.length}
            hint={`${courses.filter((c) => c.status === 'PUBLISHED').length} published`}
            icon={IconBook}
            accent="secondary"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Total Learners"
            value={totalStudents.toLocaleString()}
            hint="Across all courses"
            icon={IconUsers}
            accent="primary"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Awaiting Grading"
            value={pendingGrading}
            hint="Student submissions"
            icon={IconClipboard}
            accent="warning"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Average Rating"
            value={avgRating}
            hint={`${feedback.length} feedback entries`}
            icon={IconStar}
            accent="success"
          />
        </div>
      </div>

      {/* Courses CRUD Table */}
      <div className="lms-card overflow-hidden mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 border-bottom">
          <h2 className="h6 fw-bold text-dark mb-0">Your Courses</h2>
          <span className="small text-muted">
            Wired to <code>/api/courses</code> CRUD endpoints
          </span>
        </div>
        <div className="table-responsive">
          <table className="table lms-table mb-0">
            <thead>
              <tr>
                <th>Course</th>
                <th>Category</th>
                <th>Access</th>
                <th>Learners</th>
                <th>Lessons</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id}>
                  <td>
                    <Link
                      to={`/courses/${course.id}`}
                      className="fw-semibold text-dark text-decoration-none"
                    >
                      {course.title}
                    </Link>
                    <div className="small text-muted">{course.level} • {course.duration}</div>
                  </td>
                  <td className="small">{course.category}</td>
                  <td><span className="lms-badge lms-badge-primary">FREE</span></td>
                  <td className="small tabular-nums">{course.enrolledCount || 0}</td>
                  <td className="small tabular-nums">{course.materials?.length || 0}</td>
                  <td><StatusBadge status={course.status} /></td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <Link
                        to={`/courses/${course.id}/learn`}
                        className="btn btn-sm btn-lms-soft"
                        title="Manage materials"
                      >
                        Materials
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(course)}
                        className="btn btn-sm btn-lms-outline p-1 px-2"
                        aria-label="Edit course"
                      >
                        <IconEdit size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(course)}
                        className="btn btn-sm btn-outline-danger p-1 px-2"
                        aria-label="Delete course"
                      >
                        <IconTrash size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Panels */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="lms-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 fw-bold text-dark mb-0">Quick Actions</h2>
              <Link to="/assignments" className="small text-primary text-decoration-none fw-semibold">
                Grading Queue
              </Link>
            </div>
            <div className="row g-2">
              <div className="col-sm-6">
                <button type="button" onClick={openCreate} className="btn btn-lms-soft w-100 py-3">
                  + Add New Course
                </button>
              </div>
              <div className="col-sm-6">
                <Link to="/assignments" className="btn btn-lms-outline w-100 py-3">
                  Manage Assignments
                </Link>
              </div>
              <div className="col-sm-6">
                <Link to="/quizzes" className="btn btn-lms-outline w-100 py-3">
                  Open Quiz Builder
                </Link>
              </div>
              <div className="col-sm-6">
                <Link to="/certificates" className="btn btn-lms-outline w-100 py-3">
                  Issued Certificates
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="lms-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                <IconMessage size={17} className="text-primary" />
                <span>Latest Course Feedback</span>
              </h2>
              <Link to="/feedback" className="small text-primary text-decoration-none fw-semibold">
                View all
              </Link>
            </div>
            <div className="d-flex flex-column gap-3">
              {feedback.slice(0, 3).map((fb) => (
                <div key={fb.id} className="border rounded-3 p-3">
                  <div className="d-flex justify-content-between small mb-1">
                    <span className="fw-semibold text-dark">{fb.userName}</span>
                    <span className="text-warning fw-semibold">★ {fb.rating}/5</span>
                  </div>
                  <div className="text-muted small mb-1">{fb.comment}</div>
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>{fb.courseTitle}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Create / Edit Course Modal */}
      <ModalDialog
        open={modalOpen}
        title={editingId ? 'Edit Course' : 'Create New Course'}
        subtitle="Changes persist in local mock storage (or POST/PUT /api/courses in Spring Boot)."
        onClose={() => setModalOpen(false)}
        maxWidth={640}
      >
        <form onSubmit={handleSave} noValidate>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label small fw-medium">Course Title</label>
              <input
                type="text"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                placeholder="e.g. Microservices Architecture with Spring Cloud"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="col-12">
              <label className="form-label small fw-medium">Description</label>
              <textarea
                rows={3}
                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                placeholder="Describe what learners will build and achieve..."
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              />
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">Category</label>
              <select
                className="form-select"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                {COURSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">Level</label>
              <select
                className="form-select"
                value={form.level}
                onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
              >
                {COURSE_LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">Duration</label>
              <input
                type="text"
                className={`form-control ${errors.duration ? 'is-invalid' : ''}`}
                placeholder="12 hours"
                value={form.duration}
                onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
              />
              {errors.duration && <div className="invalid-feedback">{errors.duration}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">Status</label>
              <select
                className="form-select"
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              >
                <option value="PUBLISHED">Published</option>
                <option value="PENDING_REVIEW">Pending Review</option>
                <option value="DRAFT">Draft</option>
              </select>
            </div>
            <div className="col-12">
              <div className="small text-muted bg-light border rounded-3 px-3 py-2">
                All courses on LearnSphere are <strong>FREE</strong> for students.
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-lms-outline" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-lms-primary">
              {saving ? 'Saving...' : editingId ? 'Update Course' : 'Create Course'}
            </button>
          </div>
        </form>
      </ModalDialog>
    </SidebarLayout>
  );
}
