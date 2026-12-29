import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CourseCard,
  IconArrowRight,
  IconAward,
  IconBook,
  IconClipboard,
  IconHelpCircle,
  IconTrendingUp,
  LoadingSpinner,
  ProgressBar,
  SidebarLayout,
  StatCard,
  StatusBadge,
} from '../components';
import {
  assignmentService,
  certificateService,
  courseService,
  enrollmentService,
  quizService,
} from '../services';
import { useAuth } from '../context/useAuth';
import { formatDate } from '../utils/formatters';

export function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState({
    allCourses: [],
    enrollments: [],
    assignments: [],
    attempts: [],
    certificates: [],
  });
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    Promise.all([
      courseService.getAllCourses({ status: 'PUBLISHED' }),
      enrollmentService.getEnrollmentsByUser(user.id),
      assignmentService.getAssignments(),
      quizService.getAttemptsByUser(user.id),
      certificateService.getCertificatesByUser(user.id),
    ])
      .then(([allCourses, enrollments, assignments, attempts, certificates]) => {
        setData({ allCourses, enrollments, assignments, attempts, certificates });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  if (loading) {
    return (
      <SidebarLayout>
        <LoadingSpinner label="Loading your student dashboard..." />
      </SidebarLayout>
    );
  }

  const enrollMap = {};
  data.enrollments.forEach((e) => {
    enrollMap[Number(e.courseId)] = e.progress;
  });

  const avgProgress = data.enrollments.length
    ? Math.round(
        data.enrollments.reduce((sum, e) => sum + e.progress, 0) / data.enrollments.length
      )
    : 0;

  const avgQuiz = data.attempts.length
    ? Math.round(
        data.attempts.reduce((sum, a) => sum + a.scorePercent, 0) / data.attempts.length
      )
    : null;

  const enrolledIds = new Set(data.enrollments.map((e) => Number(e.courseId)));
  const upcomingAssignments = data.assignments
    .filter((a) => enrolledIds.has(Number(a.courseId)))
    .slice(0, 4);

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <span className="lms-badge lms-badge-primary mb-2">Student Dashboard</span>
          <h1 className="h3 fw-bold text-dark mb-1">Welcome, {user.name.split(' ')[0]}!</h1>
          <p className="text-muted small mb-0">
            All courses and certificates are completely FREE. Enroll instantly and start learning.
          </p>
        </div>
        <Link
          to="/courses"
          className="btn btn-sm btn-lms-primary rounded-pill d-inline-flex align-items-center gap-1 px-4 py-2"
        >
          <span>Browse Courses</span>
          <IconArrowRight size={15} />
        </Link>
      </div>

      {/* KPI Row */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="My Courses"
            value={data.enrollments.length}
            hint={`${data.enrollments.filter((e) => e.progress === 100).length} completed`}
            icon={IconBook}
            accent="primary"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Learning Progress"
            value={`${avgProgress}%`}
            hint="Average completion"
            icon={IconTrendingUp}
            accent="info"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Average Quiz Score"
            value={avgQuiz !== null ? `${avgQuiz}%` : '—'}
            hint={`${data.attempts.length} attempt${data.attempts.length === 1 ? '' : 's'}`}
            icon={IconHelpCircle}
            accent="secondary"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Free Certificates"
            value={data.certificates.length}
            hint="Download & print free"
            icon={IconAward}
            accent="success"
          />
        </div>
      </div>

      {/* Course Cards (Enroll Now -> Start Learning) */}
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 fw-bold text-dark mb-0">Free Courses for You</h2>
          <Link to="/enrollments" className="small text-primary text-decoration-none fw-semibold">
            View My Courses ({data.enrollments.length})
          </Link>
        </div>

        <div className="row g-4">
          {data.allCourses.slice(0, 6).map((course) => {
            const isEnrolled = Object.prototype.hasOwnProperty.call(enrollMap, Number(course.id));
            return (
              <div key={course.id} className="col-md-6 col-xl-4">
                <CourseCard
                  course={course}
                  enrolled={isEnrolled}
                  progress={isEnrolled ? enrollMap[Number(course.id)] : null}
                  onEnrolled={loadData}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Panels */}
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="lms-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                <IconClipboard size={17} className="text-primary" />
                <span>Assignments</span>
              </h2>
              <Link to="/assignments" className="small text-primary text-decoration-none fw-semibold">
                View all
              </Link>
            </div>
            {upcomingAssignments.length === 0 ? (
              <p className="small text-muted mb-0">Enroll in a course to see its assignments.</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {upcomingAssignments.map((asg) => {
                  const sub = (asg.submissions || []).find((s) => s.studentId === user.id);
                  return (
                    <div
                      key={asg.id}
                      className="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 border rounded-3"
                    >
                      <div>
                        <div className="fw-semibold small text-dark">{asg.title}</div>
                        <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                          {asg.courseTitle} • Due {formatDate(asg.dueDate)}
                        </div>
                      </div>
                      <StatusBadge
                        status={sub ? sub.status : 'PENDING'}
                        label={sub?.status === 'GRADED' ? `${sub.grade}/${asg.maxScore}` : undefined}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="lms-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 fw-bold text-dark mb-0">Learning Progress</h2>
              <Link to="/progress" className="small text-primary text-decoration-none fw-semibold">
                Details
              </Link>
            </div>
            <div className="d-flex flex-column gap-3 mb-4">
              {data.enrollments.map((enr) => (
                <ProgressBar key={enr.id} value={enr.progress} label={enr.course.title} />
              ))}
              {data.enrollments.length === 0 && (
                <p className="small text-muted mb-0">
                  Click Enroll Now on any free course above to track progress.
                </p>
              )}
            </div>
            <div className="d-flex gap-2">
              <Link to="/quizzes" className="btn btn-sm btn-lms-soft rounded-pill flex-fill">
                Quizzes
              </Link>
              <Link to="/certificates" className="btn btn-sm btn-lms-outline rounded-pill flex-fill">
                Certificates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
}
