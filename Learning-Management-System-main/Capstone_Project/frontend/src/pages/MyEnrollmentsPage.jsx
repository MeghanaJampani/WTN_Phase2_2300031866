import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  EmptyState,
  LoadingSpinner,
  ProgressBar,
  SidebarLayout,
  StatusBadge,
} from '../components';
import { enrollmentService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate } from '../utils/formatters';

export function MyEnrollmentsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    enrollmentService
      .getEnrollmentsByUser(user.id)
      .then(setEnrollments)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  const handleUnenroll = async (courseId, title) => {
    if (!window.confirm(`Unenroll from "${title}"?`)) return;
    await enrollmentService.unenroll(user.id, courseId);
    toast.info(`Unenrolled from "${title}".`);
    loadData();
  };

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">My Courses</h1>
          <p className="text-muted small mb-0">
            Access all your free enrolled courses and continue learning anytime.
          </p>
        </div>
        <Link to="/courses" className="btn btn-sm btn-lms-primary rounded-pill px-4">
          Browse More Courses
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading enrollments..." />
      ) : enrollments.length === 0 ? (
        <EmptyState
          title="No enrollments yet"
          description="Browse the course catalog and enroll in your first course to start tracking progress."
          actionLabel="Explore Courses"
          actionTo="/courses"
        />
      ) : (
        <div className="lms-card overflow-hidden">
          <div className="table-responsive">
            <table className="table lms-table mb-0">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Instructor</th>
                  <th>Enrolled</th>
                  <th style={{ minWidth: 160 }}>Progress</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <Link
                        to={`/courses/${item.courseId}`}
                        className="fw-semibold text-dark text-decoration-none"
                      >
                        {item.course.title}
                      </Link>
                      <div className="small text-muted">{item.course.category} • {item.course.level}</div>
                    </td>
                    <td className="small text-muted">{item.course.instructorName}</td>
                    <td className="small text-muted">{formatDate(item.enrolledAt)}</td>
                    <td>
                      <ProgressBar value={item.progress} />
                    </td>
                    <td>
                      <StatusBadge status={item.progress === 100 ? 'COMPLETED' : 'IN_PROGRESS'} />
                    </td>
                    <td className="text-end">
                      <div className="d-inline-flex gap-2">
                        <Link
                          to={`/courses/${item.courseId}/learn`}
                          className="btn btn-sm btn-lms-primary"
                        >
                          {item.progress === 100 ? 'Review' : 'Start Learning'}
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleUnenroll(item.courseId, item.course.title)}
                          className="btn btn-sm btn-outline-danger"
                        >
                          Drop
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </SidebarLayout>
  );
}
