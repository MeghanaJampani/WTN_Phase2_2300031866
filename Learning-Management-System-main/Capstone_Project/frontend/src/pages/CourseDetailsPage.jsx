import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  IconArrowLeft,
  IconAward,
  IconBook,
  IconCheckCircle,
  IconClock,
  IconFileText,
  IconPlay,
  IconUsers,
  LoadingSpinner,
  ProgressBar,
  RatingStars,
  StatusBadge,
} from '../components';
import { courseService, enrollmentService, feedbackService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate, getAvatarColor, getInitials } from '../utils/formatters';

export function CourseDetailsPage() {
  const { courseId } = useParams();
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [justEnrolled, setJustEnrolled] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    Promise.all([
      courseService.getCourseById(courseId),
      feedbackService.getFeedback({ courseId }),
      user ? enrollmentService.getEnrollmentsByUser(user.id) : Promise.resolve([]),
    ])
      .then(([courseData, feedbackList, enrollments]) => {
        if (!active) return;
        setCourse(courseData);
        setReviews(feedbackList);
        const match = enrollments.find((e) => Number(e.courseId) === Number(courseId));
        setEnrollment(match || null);
        setError('');
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load course.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId, user]);

  const handleEnrollNow = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to enroll for free.');
      navigate('/login', { state: { from: `/courses/${courseId}` } });
      return;
    }

    setEnrolling(true);
    try {
      const created = await enrollmentService.enrollInCourse({
        user,
        courseId: course.id,
      });
      setEnrollment(created);
      setJustEnrolled(true);
      toast.success('Successfully Enrolled!');
    } catch (err) {
      toast.error(err.message || 'Could not complete enrollment.');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <LoadingSpinner label="Loading course details..." />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error || 'Course not found.'}</div>
        <Link to="/courses" className="btn btn-lms-outline rounded-pill px-4">
          Back to Courses
        </Link>
      </div>
    );
  }

  const materials = course.materials || [];
  const groupedModules = materials.reduce((acc, item) => {
    const key = item.module || 'Course Modules';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const canManage = user && (user.role === 'INSTRUCTOR' || user.role === 'ADMIN');

  return (
    <div>
      {/* Hero Banner */}
      <div
        className="text-white py-5"
        style={{ background: course.gradient || 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)' }}
      >
        <div className="container">
          <Link
            to="/courses"
            className="d-inline-flex align-items-center gap-1 text-white text-opacity-75 text-decoration-none small mb-3"
          >
            <IconArrowLeft size={15} />
            <span>Back to Courses</span>
          </Link>

          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="badge rounded-pill bg-white text-primary fw-bold px-3">FREE</span>
                <span className="badge rounded-pill bg-white bg-opacity-25">{course.category}</span>
                <span className="badge rounded-pill bg-dark bg-opacity-25">{course.level}</span>
                {canManage && <StatusBadge status={course.status} />}
              </div>
              <h1 className="display-6 fw-bold mb-3">{course.title}</h1>
              <p className="fs-6 text-white text-opacity-90 mb-4" style={{ maxWidth: 680 }}>
                {course.description}
              </p>
              <div className="d-flex flex-wrap align-items-center gap-4 small">
                <RatingStars value={course.rating || 4.8} showValue={false} size={15} />
                <span className="fw-semibold">{Number(course.rating || 4.8).toFixed(1)} ({course.reviewCount || 0} reviews)</span>
                <span className="d-inline-flex align-items-center gap-1">
                  <IconUsers size={15} /> {course.enrolledCount || 0} students
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <IconClock size={15} /> {course.duration}
                </span>
                <span>Updated {formatDate(course.updatedAt)}</span>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="bg-white text-dark rounded-4 p-4 shadow-lg">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary fs-6 px-3 py-2 fw-bold">
                    FREE
                  </span>
                  <span className="small text-muted">Full free access</span>
                </div>

                {justEnrolled && (
                  <div className="alert alert-success py-2 px-3 small fw-semibold text-center mb-3">
                    <IconCheckCircle size={15} className="me-1" />
                    Successfully Enrolled!
                  </div>
                )}

                {enrollment ? (
                  <div className="mb-3">
                    <ProgressBar value={enrollment.progress} label="Your Progress" />
                    <Link
                      to={`/courses/${course.id}/learn`}
                      className="btn btn-lms-primary rounded-pill w-100 mt-3 py-2"
                    >
                      Start Learning
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={enrolling}
                    onClick={handleEnrollNow}
                    className="btn btn-lms-primary rounded-pill w-100 py-2 mb-2"
                  >
                    {enrolling ? 'Enrolling...' : 'Enroll Now'}
                  </button>
                )}

                {canManage && (
                  <Link
                    to={`/courses/${course.id}/learn`}
                    className="btn btn-lms-soft rounded-pill w-100 py-2 mb-2"
                  >
                    Manage Learning Materials
                  </Link>
                )}

                <ul className="list-unstyled small text-muted d-flex flex-column gap-2 mt-3 mb-0 pt-3 border-top">
                  <li className="d-flex align-items-center gap-2">
                    <IconBook size={15} className="text-primary" />
                    <span>{materials.length} free lessons & resources</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <IconAward size={15} className="text-primary" />
                    <span>FREE verified certificate on completion</span>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <IconCheckCircle size={15} className="text-primary" />
                    <span>Assignments, quizzes & progress tracking</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="lms-card p-4 mb-4">
              <h2 className="h5 fw-bold text-dark mb-3">What you’ll learn</h2>
              <div className="row g-3">
                {(course.outcomes || []).map((outcome) => (
                  <div key={outcome} className="col-md-6">
                    <div className="d-flex gap-2 small">
                      <IconCheckCircle size={17} className="text-success flex-shrink-0 mt-1" />
                      <span className="text-dark">{outcome}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lms-card p-4 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 fw-bold text-dark mb-0">Course Curriculum</h2>
                <span className="small text-muted">{materials.length} lessons</span>
              </div>

              {Object.keys(groupedModules).length === 0 ? (
                <p className="text-muted small mb-0">Learning materials are being prepared.</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {Object.entries(groupedModules).map(([moduleTitle, items]) => (
                    <div key={moduleTitle} className="border rounded-3 overflow-hidden">
                      <div className="bg-light px-3 py-2 fw-semibold small text-dark border-bottom">
                        {moduleTitle}
                      </div>
                      <ul className="list-group list-group-flush">
                        {items.map((item) => (
                          <li
                            key={item.id}
                            className="list-group-item d-flex align-items-center justify-content-between gap-2 py-3"
                          >
                            <div className="d-flex align-items-center gap-2">
                              {item.type === 'VIDEO' ? (
                                <IconPlay size={15} className="text-primary flex-shrink-0" />
                              ) : (
                                <IconFileText size={15} className="text-secondary flex-shrink-0" />
                              )}
                              <div>
                                <div className="small fw-medium text-dark">{item.title}</div>
                                <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                                  {item.type} {item.resourceName ? `• ${item.resourceName}` : ''}
                                </div>
                              </div>
                            </div>
                            <span className="small text-muted">{item.duration}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lms-card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 fw-bold text-dark mb-0">Student Feedback</h2>
                <Link to="/feedback" className="btn btn-sm btn-lms-soft rounded-pill px-3">
                  Write Feedback
                </Link>
              </div>
              {reviews.length === 0 ? (
                <p className="text-muted small mb-0">
                  No reviews yet. Be the first student to share feedback!
                </p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="border rounded-3 p-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <div className="fw-semibold small text-dark">{rev.userName}</div>
                        <RatingStars value={rev.rating} size={14} />
                      </div>
                      <p className="small text-muted mb-1">{rev.comment}</p>
                      <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                        {rev.category} • {formatDate(rev.createdAt)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="lms-card p-4">
              <h3 className="h6 fw-bold text-dark mb-3">Instructor</h3>
              <div className="d-flex align-items-center gap-3 mb-3">
                <span
                  className="lms-avatar"
                  style={{ width: 48, height: 48, backgroundColor: getAvatarColor('INSTRUCTOR') }}
                >
                  {getInitials(course.instructorName)}
                </span>
                <div>
                  <div className="fw-bold text-dark">{course.instructorName}</div>
                  <div className="small text-muted">LearnSphere Faculty</div>
                </div>
              </div>
              <p className="small text-muted mb-0" style={{ lineHeight: 1.6 }}>
                Dedicated educator helping students build practical, job-ready skills through
                free structured courses and hands-on assignments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
