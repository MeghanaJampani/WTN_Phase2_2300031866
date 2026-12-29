import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  EmptyState,
  IconAward,
  IconBook,
  IconCheckCircle,
  IconTrendingUp,
  LoadingSpinner,
  ProgressBar,
  SidebarLayout,
  StatCard,
} from '../components';
import { assignmentService, certificateService, enrollmentService, quizService } from '../services';
import { useAuth } from '../context/useAuth';

export function ProgressPage() {
  const { user } = useAuth();
  const [data, setData] = useState({
    enrollments: [],
    attempts: [],
    assignments: [],
    certificates: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      enrollmentService.getEnrollmentsByUser(user.id),
      quizService.getAttemptsByUser(user.id),
      assignmentService.getAssignments(),
      certificateService.getCertificatesByUser(user.id),
    ])
      .then(([enrollments, attempts, assignments, certificates]) => {
        if (active) setData({ enrollments, attempts, assignments, certificates });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user.id]);

  if (loading) {
    return (
      <SidebarLayout>
        <LoadingSpinner label="Calculating your progress..." />
      </SidebarLayout>
    );
  }

  const avgProgress = data.enrollments.length
    ? Math.round(
        data.enrollments.reduce((sum, e) => sum + e.progress, 0) / data.enrollments.length
      )
    : 0;

  const avgQuiz = data.attempts.length
    ? Math.round(
        data.attempts.reduce((sum, a) => sum + a.scorePercent, 0) / data.attempts.length
      )
    : 0;

  const totalLessonsCompleted = data.enrollments.reduce(
    (sum, e) => sum + (e.completedMaterialIds?.length || 0),
    0
  );

  const gradedSubs = data.assignments.flatMap((a) =>
    (a.submissions || []).filter((s) => s.studentId === user.id && s.status === 'GRADED')
  );
  const completedCourses = data.enrollments.filter((e) => e.progress === 100).length;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (avgProgress / 100) * circumference;

  return (
    <SidebarLayout>
      <div className="mb-4">
        <h1 className="h3 fw-bold text-dark mb-1">Progress Tracking</h1>
        <p className="text-muted small mb-0">
          Visualize your course completion, quiz mastery, and learning milestones.
        </p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard label="Overall Progress" value={`${avgProgress}%`} icon={IconTrendingUp} accent="primary" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard label="Lessons Completed" value={totalLessonsCompleted} icon={IconBook} accent="info" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard label="Average Quiz Score" value={data.attempts.length ? `${avgQuiz}%` : '—'} icon={IconCheckCircle} accent="success" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard label="Certificates Earned" value={data.certificates.length} icon={IconAward} accent="warning" />
        </div>
      </div>

      {data.enrollments.length === 0 ? (
        <EmptyState
          title="No progress recorded yet"
          description="Enroll in a course and complete lessons to see your live analytics here."
          actionLabel="Browse Courses"
          actionTo="/courses"
        />
      ) : (
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="lms-card p-4 h-100 text-center d-flex flex-column justify-content-center align-items-center">
              <h2 className="h6 fw-bold text-dark mb-3">Completion Overview</h2>
              <svg width="144" height="144" viewBox="0 0 144 144" className="mb-3">
                <circle cx="72" cy="72" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="12" />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 72 72)"
                />
                <text
                  x="72"
                  y="78"
                  textAnchor="middle"
                  fontSize="26"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {avgProgress}%
                </text>
              </svg>
              <div className="small text-muted">
                <strong>{completedCourses}</strong> of <strong>{data.enrollments.length}</strong> courses completed
              </div>
              <div className="small text-muted mt-1">
                <strong>{gradedSubs.length}</strong> assignments graded
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="lms-card p-4 h-100">
              <h2 className="h6 fw-bold text-dark mb-3">Progress by Course</h2>
              <div className="d-flex flex-column gap-4">
                {data.enrollments.map((enr) => {
                  const totalMats = enr.course.materials?.length || 0;
                  const doneMats = enr.completedMaterialIds?.length || 0;
                  return (
                    <div key={enr.id} className="pb-3 border-bottom">
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <div>
                          <div className="fw-semibold text-dark">{enr.course.title}</div>
                          <div className="small text-muted">
                            {doneMats} / {totalMats} lessons completed • {enr.course.category}
                          </div>
                        </div>
                        <Link
                          to={`/courses/${enr.courseId}/learn`}
                          className="btn btn-sm btn-lms-soft"
                        >
                          {enr.progress === 100 ? 'Review' : 'Continue'}
                        </Link>
                      </div>
                      <ProgressBar value={enr.progress} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </SidebarLayout>
  );
}
