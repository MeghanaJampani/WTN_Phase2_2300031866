import { useEffect, useState } from 'react';
import {
  EmptyState,
  IconMessage,
  IconTrash,
  LoadingSpinner,
  RatingStars,
  SidebarLayout,
} from '../components';
import { courseService, feedbackService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate, getAvatarColor, getInitials } from '../utils/formatters';
import { validateFeedbackForm } from '../utils/validators';

export function FeedbackPage() {
  const { user } = useAuth();
  const toast = useToast();

  const [courses, setCourses] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [filterCourse, setFilterCourse] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    courseId: '',
    rating: 5,
    category: 'Course Content',
    comment: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isAdmin = user.role === 'ADMIN';

  const loadData = async () => {
    setLoading(true);
    try {
      const [courseData, fbData] = await Promise.all([
        courseService.getAllCourses({ status: 'PUBLISHED' }),
        feedbackService.getFeedback({ courseId: filterCourse }),
      ]);
      setCourses(courseData);
      setFeedbackList(fbData);
      if (!form.courseId && courseData.length > 0) {
        setForm((p) => ({ ...p, courseId: String(courseData[0].id) }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterCourse]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateFeedbackForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      await feedbackService.submitFeedback({ ...form, user });
      toast.success('Thank you! Your feedback has been submitted.');
      setForm((p) => ({ ...p, rating: 5, comment: '' }));
      setErrors({});
      loadData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this feedback entry?')) return;
    await feedbackService.deleteFeedback(id, user.name);
    toast.info('Feedback removed.');
    loadData();
  };

  const avgRating = feedbackList.length
    ? (feedbackList.reduce((s, f) => s + Number(f.rating), 0) / feedbackList.length).toFixed(1)
    : '—';

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Course Feedback</h1>
          <p className="text-muted small mb-0">
            Share ratings and constructive suggestions to help improve every LearnSphere course.
          </p>
        </div>
        <div className="lms-card px-3 py-2 d-flex align-items-center gap-2">
          <RatingStars value={Number(avgRating) || 0} size={15} />
          <span className="fw-bold small text-dark tabular-nums">{avgRating} avg</span>
          <span className="small text-muted">({feedbackList.length})</span>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <form onSubmit={handleSubmit} className="lms-card p-4" noValidate>
            <h2 className="h6 fw-bold text-dark mb-3">Submit Feedback</h2>
            <div className="mb-3">
              <label className="form-label small fw-medium">Select Course</label>
              <select
                className={`form-select ${errors.courseId ? 'is-invalid' : ''}`}
                value={form.courseId}
                onChange={(e) => setForm((p) => ({ ...p, courseId: e.target.value }))}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
              {errors.courseId && <div className="invalid-feedback">{errors.courseId}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label small fw-medium d-block">Overall Rating</label>
              <RatingStars
                value={form.rating}
                interactive
                size={24}
                onChange={(rating) => setForm((p) => ({ ...p, rating }))}
              />
              {errors.rating && <div className="small text-danger mt-1">{errors.rating}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label small fw-medium">Category</label>
              <select
                className="form-select"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                <option value="Course Content">Course Content</option>
                <option value="Instructor">Instructor</option>
                <option value="Learning Experience">Learning Experience</option>
                <option value="Assignments & Quizzes">Assignments & Quizzes</option>
                <option value="Platform / Technical">Platform / Technical</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-medium">Your Feedback</label>
              <textarea
                rows={4}
                className={`form-control ${errors.comment ? 'is-invalid' : ''}`}
                placeholder="What worked well? What could be improved?"
                value={form.comment}
                onChange={(e) => setForm((p) => ({ ...p, comment: e.target.value }))}
              />
              {errors.comment && <div className="invalid-feedback">{errors.comment}</div>}
            </div>

            <button type="submit" disabled={submitting} className="btn btn-lms-primary w-100">
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h6 fw-bold text-dark mb-0">Recent Feedback</h2>
            <select
              className="form-select form-select-sm"
              style={{ width: 220 }}
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
            >
              <option value="ALL">All Courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <LoadingSpinner label="Loading feedback..." />
          ) : feedbackList.length === 0 ? (
            <EmptyState
              title="No feedback yet"
              description="Be the first to share thoughts about this course."
              icon={IconMessage}
            />
          ) : (
            <div className="d-flex flex-column gap-3">
              {feedbackList.map((fb) => (
                <div key={fb.id} className="lms-card p-4">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="lms-avatar"
                        style={{
                          width: 34,
                          height: 34,
                          fontSize: '0.78rem',
                          backgroundColor: getAvatarColor(fb.userRole),
                        }}
                      >
                        {getInitials(fb.userName)}
                      </span>
                      <div>
                        <div className="fw-semibold small text-dark">{fb.userName}</div>
                        <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                          {fb.courseTitle} • {formatDate(fb.createdAt)}
                        </div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <RatingStars value={fb.rating} size={14} />
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDelete(fb.id)}
                          className="btn btn-sm btn-link text-danger p-0"
                          aria-label="Delete feedback"
                        >
                          <IconTrash size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="small text-dark mb-2">{fb.comment}</p>
                  <span className="lms-badge lms-badge-neutral">{fb.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
