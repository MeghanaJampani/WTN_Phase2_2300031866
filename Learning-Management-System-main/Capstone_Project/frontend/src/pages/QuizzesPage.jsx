import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IconClock,
  IconHelpCircle,
  IconPlus,
  LoadingSpinner,
  ModalDialog,
  SidebarLayout,
  StatusBadge,
} from '../components';
import { courseService, quizService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDateTime } from '../utils/formatters';
import { validateQuizForm } from '../utils/validators';

const emptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  correctIndex: 0,
});

export function QuizzesPage() {
  const { user } = useAuth();
  const toast = useToast();

  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showCreate, setShowCreate] = useState(false);
  const [quizForm, setQuizForm] = useState({
    courseId: '',
    title: '',
    description: '',
    timeLimitMinutes: 10,
    passScore: 70,
    questions: [emptyQuestion()],
  });
  const [formError, setFormError] = useState('');

  const isStaff = user.role === 'INSTRUCTOR' || user.role === 'ADMIN';

  const loadData = async () => {
    setLoading(true);
    try {
      const [quizList, attemptList, courseList] = await Promise.all([
        quizService.getQuizzes(),
        quizService.getAttemptsByUser(user.id),
        courseService.getAllCourses({ status: 'ALL' }),
      ]);
      setQuizzes(quizList);
      setAttempts(attemptList);
      setCourses(courseList);
      if (!quizForm.courseId && courseList.length > 0) {
        setQuizForm((p) => ({ ...p, courseId: String(courseList[0].id) }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  const updateQuestion = (idx, patch) => {
    setQuizForm((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) => (i === idx ? { ...q, ...patch } : q)),
    }));
  };

  const updateOption = (qIdx, optIdx, value) => {
    setQuizForm((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) => {
        if (i !== qIdx) return q;
        const nextOpts = [...q.options];
        nextOpts[optIdx] = value;
        return { ...q, options: nextOpts };
      }),
    }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const errs = validateQuizForm(quizForm);
    if (Object.keys(errs).length > 0) {
      setFormError(Object.values(errs)[0]);
      return;
    }
    try {
      await quizService.createQuiz(quizForm, user);
      toast.success('Quiz published successfully!');
      setShowCreate(false);
      setFormError('');
      setQuizForm({
        courseId: courses[0] ? String(courses[0].id) : '',
        title: '',
        description: '',
        timeLimitMinutes: 10,
        passScore: 70,
        questions: [emptyQuestion()],
      });
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <SidebarLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Quizzes & Assessments</h1>
          <p className="text-muted small mb-0">
            Test your understanding with timed quizzes and review instant scoring explanations.
          </p>
        </div>
        {isStaff && (
          <button
            type="button"
            onClick={() => setShowCreate(true)}
            className="btn btn-sm btn-lms-primary d-inline-flex align-items-center gap-1 px-3"
          >
            <IconPlus size={15} />
            <span>Create Quiz</span>
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner label="Loading quizzes..." />
      ) : (
        <>
          <div className="row g-4 mb-5">
            {quizzes.map((quiz) => {
              const bestAttempt = attempts
                .filter((a) => a.quizId === quiz.id)
                .sort((a, b) => b.scorePercent - a.scorePercent)[0];

              return (
                <div key={quiz.id} className="col-md-6 col-xl-4">
                  <div className="lms-card lms-card-hover p-4 h-100 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <span className="small fw-medium text-primary">{quiz.courseTitle}</span>
                      {bestAttempt && (
                        <StatusBadge
                          status={bestAttempt.passed ? 'PASSED' : 'FAILED'}
                          label={`Best: ${bestAttempt.scorePercent}%`}
                        />
                      )}
                    </div>
                    <h2 className="h6 fw-bold text-dark mb-2">{quiz.title}</h2>
                    <p className="small text-muted flex-grow-1 mb-3">{quiz.description}</p>

                    <div className="d-flex flex-wrap gap-3 small text-muted mb-3">
                      <span className="d-inline-flex align-items-center gap-1">
                        <IconHelpCircle size={14} /> {quiz.questions.length} questions
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <IconClock size={14} /> {quiz.timeLimitMinutes} min
                      </span>
                      <span>Pass: {quiz.passScore}%</span>
                    </div>

                    <Link
                      to={`/quizzes/${quiz.id}`}
                      className="btn btn-sm btn-lms-primary w-100 mt-auto"
                    >
                      {bestAttempt ? 'Retake Quiz' : 'Start Quiz'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {attempts.length > 0 && (
            <div>
              <h2 className="h5 fw-bold text-dark mb-3">Recent Quiz Attempts</h2>
              <div className="lms-card overflow-hidden">
                <div className="table-responsive">
                  <table className="table lms-table mb-0">
                    <thead>
                      <tr>
                        <th>Quiz</th>
                        <th>Date</th>
                        <th>Correct</th>
                        <th>Score</th>
                        <th>Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attempts.map((att) => {
                        const q = quizzes.find((item) => item.id === att.quizId);
                        return (
                          <tr key={att.id}>
                            <td className="fw-medium text-dark">{q?.title || att.quizId}</td>
                            <td className="small text-muted">{formatDateTime(att.submittedAt)}</td>
                            <td className="small tabular-nums">
                              {att.correctCount} / {att.totalQuestions}
                            </td>
                            <td className="fw-semibold tabular-nums">{att.scorePercent}%</td>
                            <td>
                              <StatusBadge status={att.passed ? 'PASSED' : 'FAILED'} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Instructor Create Quiz Modal */}
      <ModalDialog
        open={showCreate}
        title="Create New Quiz"
        onClose={() => setShowCreate(false)}
        maxWidth={720}
      >
        <form onSubmit={handleCreate}>
          {formError && <div className="alert alert-danger py-2 small">{formError}</div>}
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label small fw-medium">Course</label>
              <select
                className="form-select"
                value={quizForm.courseId}
                onChange={(e) => setQuizForm((p) => ({ ...p, courseId: e.target.value }))}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-medium">Minutes</label>
              <input
                type="number"
                className="form-control"
                value={quizForm.timeLimitMinutes}
                onChange={(e) => setQuizForm((p) => ({ ...p, timeLimitMinutes: e.target.value }))}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-medium">Pass %</label>
              <input
                type="number"
                className="form-control"
                value={quizForm.passScore}
                onChange={(e) => setQuizForm((p) => ({ ...p, passScore: e.target.value }))}
              />
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Quiz Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. REST API Security Checkpoint"
                value={quizForm.title}
                onChange={(e) => setQuizForm((p) => ({ ...p, title: e.target.value }))}
              />
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Short Description</label>
              <input
                type="text"
                className="form-control"
                placeholder="What topics does this quiz assess?"
                value={quizForm.description}
                onChange={(e) => setQuizForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
          </div>

          <div className="d-flex flex-column gap-3 mb-3">
            {quizForm.questions.map((q, qIdx) => (
              <div key={qIdx} className="border rounded-3 p-3 bg-light">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small fw-bold text-dark">Question {qIdx + 1}</span>
                  {quizForm.questions.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-danger p-0"
                      onClick={() =>
                        setQuizForm((p) => ({
                          ...p,
                          questions: p.questions.filter((_, i) => i !== qIdx),
                        }))
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  className="form-control form-control-sm mb-2"
                  placeholder="Enter question prompt..."
                  value={q.question}
                  onChange={(e) => updateQuestion(qIdx, { question: e.target.value })}
                />
                <div className="row g-2">
                  {q.options.map((opt, optIdx) => (
                    <div key={optIdx} className="col-md-6">
                      <div className="input-group input-group-sm">
                        <span className="input-group-text">
                          <input
                            type="radio"
                            name={`correct-${qIdx}`}
                            checked={Number(q.correctIndex) === optIdx}
                            onChange={() => updateQuestion(qIdx, { correctIndex: optIdx })}
                            aria-label={`Mark option ${optIdx + 1} correct`}
                          />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder={`Option ${optIdx + 1}`}
                          value={opt}
                          onChange={(e) => updateOption(qIdx, optIdx, e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-sm btn-lms-soft mb-4"
            onClick={() =>
              setQuizForm((p) => ({ ...p, questions: [...p.questions, emptyQuestion()] }))
            }
          >
            + Add Another Question
          </button>

          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-lms-outline" onClick={() => setShowCreate(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-lms-primary">
              Publish Quiz
            </button>
          </div>
        </form>
      </ModalDialog>
    </SidebarLayout>
  );
}
