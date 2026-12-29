import { useEffect, useState } from 'react';
import {
  EmptyState,
  IconClipboard,
  IconClock,
  IconPlus,
  LoadingSpinner,
  ModalDialog,
  SidebarLayout,
  StatusBadge,
} from '../components';
import { assignmentService, courseService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate, formatDateTime } from '../utils/formatters';
import { validateAssignmentForm, validateSubmissionForm } from '../utils/validators';

export function AssignmentsPage() {
  const { user } = useAuth();
  const toast = useToast();

  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  // Student submit modal
  const [submitTarget, setSubmitTarget] = useState(null);
  const [subForm, setSubForm] = useState({ submissionUrl: '', notes: '' });
  const [subErrors, setSubErrors] = useState({});

  // Instructor create modal
  const [showCreate, setShowCreate] = useState(false);
  const [asgForm, setAsgForm] = useState({
    courseId: '',
    title: '',
    dueDate: '2027-01-25',
    maxScore: 100,
    instructions: '',
  });
  const [asgErrors, setAsgErrors] = useState({});

  // Instructor grading modal
  const [gradeTarget, setGradeTarget] = useState(null);
  const [gradeForm, setGradeForm] = useState({ grade: '', feedback: '' });

  const isStaff = user.role === 'INSTRUCTOR' || user.role === 'ADMIN';

  const loadData = async () => {
    setLoading(true);
    try {
      const [asgList, courseList] = await Promise.all([
        assignmentService.getAssignments({ courseId: courseFilter }),
        courseService.getAllCourses({ status: 'ALL' }),
      ]);
      setAssignments(asgList);
      setCourses(courseList);
      if (!asgForm.courseId && courseList.length > 0) {
        setAsgForm((p) => ({ ...p, courseId: String(courseList[0].id) }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseFilter]);

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    const errs = validateSubmissionForm(subForm);
    if (Object.keys(errs).length > 0) {
      setSubErrors(errs);
      return;
    }
    try {
      await assignmentService.submitAssignment({
        assignmentId: submitTarget.id,
        student: user,
        submissionUrl: subForm.submissionUrl,
        notes: subForm.notes,
      });
      toast.success('Assignment submitted successfully!');
      setSubmitTarget(null);
      setSubForm({ submissionUrl: '', notes: '' });
      setSubErrors({});
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    const errs = validateAssignmentForm(asgForm);
    if (Object.keys(errs).length > 0) {
      setAsgErrors(errs);
      return;
    }
    try {
      await assignmentService.createAssignment(asgForm, user);
      toast.success('Assignment published!');
      setShowCreate(false);
      setAsgForm({
        courseId: courses[0] ? String(courses[0].id) : '',
        title: '',
        dueDate: '2027-01-25',
        maxScore: 100,
        instructions: '',
      });
      setAsgErrors({});
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGradeSubmit = async (e) => {
    e.preventDefault();
    const max = gradeTarget.assignment.maxScore;
    const score = Number(gradeForm.grade);
    if (gradeForm.grade === '' || Number.isNaN(score) || score < 0 || score > max) {
      toast.error(`Enter a grade between 0 and ${max}.`);
      return;
    }
    try {
      await assignmentService.gradeSubmission({
        assignmentId: gradeTarget.assignment.id,
        submissionId: gradeTarget.submission.id,
        grade: score,
        feedback: gradeForm.feedback,
        instructorName: user.name,
      });
      toast.success('Submission graded!');
      setGradeTarget(null);
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Assignments</h1>
          <p className="text-muted small mb-0">
            {isStaff
              ? 'Create coursework and grade learner submissions with actionable feedback.'
              : 'Submit project work, track due dates, and review instructor feedback.'}
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <select
            className="form-select form-select-sm"
            style={{ width: 220 }}
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            aria-label="Filter assignments by course"
          >
            <option value="ALL">All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>

          {isStaff && (
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="btn btn-sm btn-lms-primary d-inline-flex align-items-center gap-1 px-3"
            >
              <IconPlus size={15} />
              <span>New Assignment</span>
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading assignments..." />
      ) : assignments.length === 0 ? (
        <EmptyState
          title="No assignments found"
          description="There are no assignments matching your selected course filter."
          icon={IconClipboard}
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {assignments.map((asg) => {
            const mySubmission = (asg.submissions || []).find((s) => s.studentId === user.id);
            const status = mySubmission ? mySubmission.status : 'PENDING';

            return (
              <div key={asg.id} className="lms-card p-4">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-2">
                  <div>
                    <div className="small text-primary fw-medium mb-1">{asg.courseTitle}</div>
                    <h2 className="h5 fw-bold text-dark mb-1">{asg.title}</h2>
                    <div className="d-flex flex-wrap gap-3 small text-muted">
                      <span className="d-inline-flex align-items-center gap-1">
                        <IconClock size={14} /> Due {formatDate(asg.dueDate)}
                      </span>
                      <span>Max Score: <strong className="text-dark">{asg.maxScore}</strong></span>
                      <span>Submissions: <strong className="text-dark">{asg.submissions?.length || 0}</strong></span>
                    </div>
                  </div>
                  {!isStaff && <StatusBadge status={status} />}
                </div>

                <p className="small text-muted mb-3">{asg.instructions}</p>

                {!isStaff ? (
                  mySubmission ? (
                    <div className="bg-light border rounded-3 p-3">
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <span className="small fw-semibold text-dark">
                          Submitted {formatDateTime(mySubmission.submittedAt)}
                        </span>
                        {mySubmission.status === 'GRADED' ? (
                          <span className="badge text-bg-success fs-6 tabular-nums">
                            {mySubmission.grade} / {asg.maxScore}
                          </span>
                        ) : (
                          <StatusBadge status="SUBMITTED" label="Awaiting Grade" />
                        )}
                      </div>
                      {mySubmission.submissionUrl && (
                        <div className="small mb-1">
                          Link:{' '}
                          <a href={mySubmission.submissionUrl} target="_blank" rel="noreferrer">
                            {mySubmission.submissionUrl}
                          </a>
                        </div>
                      )}
                      {mySubmission.notes && <div className="small text-muted mb-2">{mySubmission.notes}</div>}
                      {mySubmission.feedback && (
                        <div className="p-2 px-3 bg-white rounded-2 border-start border-3 border-success small">
                          <strong className="text-dark">Instructor Feedback:</strong> {mySubmission.feedback}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitTarget(asg);
                          setSubForm({
                            submissionUrl: mySubmission.submissionUrl || '',
                            notes: mySubmission.notes || '',
                          });
                        }}
                        className="btn btn-sm btn-lms-outline mt-3"
                      >
                        Update Submission
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitTarget(asg);
                        setSubForm({ submissionUrl: '', notes: '' });
                        setSubErrors({});
                      }}
                      className="btn btn-sm btn-lms-primary px-3"
                    >
                      Submit Assignment
                    </button>
                  )
                ) : (
                  <div className="border-top pt-3 mt-2">
                    <div className="small fw-semibold text-dark mb-2">Student Submissions</div>
                    {(!asg.submissions || asg.submissions.length === 0) ? (
                      <div className="small text-muted">No student submissions received yet.</div>
                    ) : (
                      <div className="table-responsive">
                        <table className="table lms-table table-sm mb-0">
                          <thead>
                            <tr>
                              <th>Student</th>
                              <th>Submitted</th>
                              <th>Status</th>
                              <th>Score</th>
                              <th className="text-end">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {asg.submissions.map((sub) => (
                              <tr key={sub.id}>
                                <td>
                                  <div className="fw-medium text-dark">{sub.studentName}</div>
                                  {sub.submissionUrl && (
                                    <a
                                      href={sub.submissionUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="small"
                                    >
                                      View link
                                    </a>
                                  )}
                                </td>
                                <td className="small text-muted">{formatDateTime(sub.submittedAt)}</td>
                                <td><StatusBadge status={sub.status} /></td>
                                <td className="small fw-semibold tabular-nums">
                                  {sub.grade !== null ? `${sub.grade} / ${asg.maxScore}` : '—'}
                                </td>
                                <td className="text-end">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setGradeTarget({ assignment: asg, submission: sub });
                                      setGradeForm({
                                        grade: sub.grade ?? '',
                                        feedback: sub.feedback || '',
                                      });
                                    }}
                                    className="btn btn-sm btn-lms-soft"
                                  >
                                    {sub.status === 'GRADED' ? 'Edit Grade' : 'Grade'}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Submit Assignment Modal */}
      <ModalDialog
        open={Boolean(submitTarget)}
        title="Submit Assignment"
        subtitle={submitTarget?.title}
        onClose={() => setSubmitTarget(null)}
      >
        <form onSubmit={handleStudentSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label small fw-medium">Project / Repository URL</label>
            <input
              type="url"
              className={`form-control ${subErrors.submissionUrl ? 'is-invalid' : ''}`}
              placeholder="https://github.com/username/project"
              value={subForm.submissionUrl}
              onChange={(e) => setSubForm((p) => ({ ...p, submissionUrl: e.target.value }))}
            />
            {subErrors.submissionUrl && (
              <div className="invalid-feedback">{subErrors.submissionUrl}</div>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label small fw-medium">Submission Notes</label>
            <textarea
              rows={4}
              className={`form-control ${subErrors.notes ? 'is-invalid' : ''}`}
              placeholder="Summarize your solution, design choices, or paste your written response..."
              value={subForm.notes}
              onChange={(e) => setSubForm((p) => ({ ...p, notes: e.target.value }))}
            />
            {subErrors.notes && <div className="invalid-feedback">{subErrors.notes}</div>}
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-lms-outline" onClick={() => setSubmitTarget(null)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-lms-primary">
              Turn In Work
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Create Assignment Modal */}
      <ModalDialog
        open={showCreate}
        title="Create New Assignment"
        onClose={() => setShowCreate(false)}
      >
        <form onSubmit={handleCreateAssignment} noValidate>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label small fw-medium">Course</label>
              <select
                className={`form-select ${asgErrors.courseId ? 'is-invalid' : ''}`}
                value={asgForm.courseId}
                onChange={(e) => setAsgForm((p) => ({ ...p, courseId: e.target.value }))}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Assignment Title</label>
              <input
                type="text"
                className={`form-control ${asgErrors.title ? 'is-invalid' : ''}`}
                placeholder="e.g. Build REST Pagination Endpoint"
                value={asgForm.title}
                onChange={(e) => setAsgForm((p) => ({ ...p, title: e.target.value }))}
              />
              {asgErrors.title && <div className="invalid-feedback">{asgErrors.title}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-medium">Due Date</label>
              <input
                type="date"
                className={`form-control ${asgErrors.dueDate ? 'is-invalid' : ''}`}
                value={asgForm.dueDate}
                onChange={(e) => setAsgForm((p) => ({ ...p, dueDate: e.target.value }))}
              />
              {asgErrors.dueDate && <div className="invalid-feedback">{asgErrors.dueDate}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-medium">Max Score</label>
              <input
                type="number"
                className={`form-control ${asgErrors.maxScore ? 'is-invalid' : ''}`}
                value={asgForm.maxScore}
                onChange={(e) => setAsgForm((p) => ({ ...p, maxScore: e.target.value }))}
              />
              {asgErrors.maxScore && <div className="invalid-feedback">{asgErrors.maxScore}</div>}
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Instructions</label>
              <textarea
                rows={4}
                className={`form-control ${asgErrors.instructions ? 'is-invalid' : ''}`}
                placeholder="Explain deliverables and grading criteria..."
                value={asgForm.instructions}
                onChange={(e) => setAsgForm((p) => ({ ...p, instructions: e.target.value }))}
              />
              {asgErrors.instructions && (
                <div className="invalid-feedback">{asgErrors.instructions}</div>
              )}
            </div>
          </div>
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-lms-outline" onClick={() => setShowCreate(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-lms-primary">
              Publish Assignment
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Grade Submission Modal */}
      <ModalDialog
        open={Boolean(gradeTarget)}
        title="Grade Submission"
        subtitle={
          gradeTarget
            ? `${gradeTarget.submission.studentName} — ${gradeTarget.assignment.title}`
            : ''
        }
        onClose={() => setGradeTarget(null)}
      >
        {gradeTarget && (
          <form onSubmit={handleGradeSubmit}>
            <div className="bg-light border rounded-3 p-3 small mb-3">
              <div className="fw-semibold text-dark mb-1">Student Notes:</div>
              <div className="text-muted">{gradeTarget.submission.notes || 'No notes provided.'}</div>
            </div>
            <div className="mb-3">
              <label className="form-label small fw-medium">
                Score (out of {gradeTarget.assignment.maxScore})
              </label>
              <input
                type="number"
                min={0}
                max={gradeTarget.assignment.maxScore}
                className="form-control"
                value={gradeForm.grade}
                onChange={(e) => setGradeForm((p) => ({ ...p, grade: e.target.value }))}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label small fw-medium">Instructor Feedback</label>
              <textarea
                rows={3}
                className="form-control"
                placeholder="Share strengths and areas to improve..."
                value={gradeForm.feedback}
                onChange={(e) => setGradeForm((p) => ({ ...p, feedback: e.target.value }))}
              />
            </div>
            <div className="d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-lms-outline" onClick={() => setGradeTarget(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-lms-primary">
                Save Grade
              </button>
            </div>
          </form>
        )}
      </ModalDialog>
    </SidebarLayout>
  );
}
