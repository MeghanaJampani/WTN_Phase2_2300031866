import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { enrollmentService } from '../services';
import { IconBook, IconCheckCircle, IconClock, IconStar } from './Icons';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';

export function CourseCard({
  course,
  enrolled = false,
  progress = null,
  showStatus = false,
  onEnrolled,
}) {
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [enrolling, setEnrolling] = useState(false);
  const [justEnrolled, setJustEnrolled] = useState(false);

  const isCurrentlyEnrolled = enrolled || justEnrolled;

  const handleEnrollNow = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to enroll for free.');
      navigate('/login', { state: { from: `/courses/${course.id}` } });
      return;
    }

    setEnrolling(true);
    try {
      const result = await enrollmentService.enrollInCourse({
        user,
        courseId: course.id,
      });
      setJustEnrolled(true);
      toast.success(result.message || 'Successfully Enrolled!');
      onEnrolled?.(course.id, result);
    } catch (err) {
      toast.error(err.message || 'Could not enroll in course.');
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="lms-card lms-card-hover h-100 d-flex flex-column overflow-hidden">
      <div
        className="lms-course-thumb"
        style={{
          background:
            course.gradient || 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
        }}
      >
        <div className="d-flex justify-content-between align-items-start gap-2 position-relative" style={{ zIndex: 1 }}>
          <span className="badge rounded-pill bg-white text-primary fw-bold px-3 py-1">
            FREE
          </span>
          <span className="badge rounded-pill bg-dark bg-opacity-25 text-white fw-medium px-2 py-1">
            {course.category}
          </span>
        </div>
        <div className="position-relative" style={{ zIndex: 1 }}>
          <div className="d-inline-flex align-items-center justify-content-center rounded-3 bg-white bg-opacity-25 p-2 mb-2">
            <IconBook size={20} />
          </div>
          <div className="small text-white fw-medium">{course.instructorName}</div>
        </div>
      </div>

      <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
          <div className="d-inline-flex align-items-center gap-1 small fw-semibold text-dark tabular-nums">
            <IconStar size={14} filled />
            <span>{Number(course.rating || 4.8).toFixed(1)}</span>
          </div>
          {showStatus ? (
            <StatusBadge status={course.status} />
          ) : isCurrentlyEnrolled ? (
            <span className="lms-badge lms-badge-success">
              <IconCheckCircle size={12} /> Enrolled
            </span>
          ) : (
            <span className="small text-muted">{course.level}</span>
          )}
        </div>

        <h3 className="h6 fw-bold text-dark mb-2" style={{ lineHeight: 1.4 }}>
          <Link to={`/courses/${course.id}`} className="text-decoration-none text-dark">
            {course.title}
          </Link>
        </h3>

        <p
          className="text-muted small mb-3 flex-grow-1"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {course.description}
        </p>

        {isCurrentlyEnrolled && progress !== null && (
          <div className="mb-3">
            <ProgressBar value={progress} label="Learning Progress" />
          </div>
        )}

        <div className="d-flex align-items-center justify-content-between small text-muted mb-3">
          <span className="d-inline-flex align-items-center gap-1">
            <IconClock size={14} />
            {course.duration || 'Self-paced'}
          </span>
          <span className="fw-bold text-primary">FREE</span>
        </div>

        {justEnrolled && (
          <div className="alert alert-success py-1 px-2 small text-center mb-2 rounded-3">
            Successfully Enrolled!
          </div>
        )}

        <div className="d-flex align-items-center gap-2 pt-3 border-top mt-auto">
          {isCurrentlyEnrolled ? (
            <Link
              to={`/courses/${course.id}/learn`}
              className="btn btn-sm btn-lms-primary rounded-pill flex-fill py-2"
            >
              Start Learning
            </Link>
          ) : (
            <button
              type="button"
              disabled={enrolling}
              onClick={handleEnrollNow}
              className="btn btn-sm btn-lms-primary rounded-pill flex-fill py-2"
            >
              {enrolling ? 'Enrolling...' : 'Enroll Now'}
            </button>
          )}
          <Link
            to={`/courses/${course.id}`}
            className="btn btn-sm btn-lms-outline rounded-pill px-3 py-2"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}
