import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  IconArrowLeft,
  IconCheckCircle,
  IconClock,
  LoadingSpinner,
  ProgressBar,
  SidebarLayout,
  StatusBadge,
} from '../components';
import { quizService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatCountdown } from '../utils/formatters';

export function QuizAttemptPage() {
  const { quizId } = useParams();
  const { user } = useAuth();
  const toast = useToast();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    quizService
      .getQuizById(quizId)
      .then((q) => {
        if (!active) return;
        setQuiz(q);
        setAnswers(new Array(q.questions.length).fill(null));
        setSecondsLeft((q.timeLimitMinutes || 10) * 60);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [quizId, toast]);

  useEffect(() => {
    if (!quiz || result || secondsLeft <= 0) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [quiz, result, secondsLeft]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!quiz) return;
    if (answers.some((a) => a === null)) {
      toast.warning('Please answer every question before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const attempt = await quizService.submitQuizAttempt({
        quizId: quiz.id,
        user,
        answers,
      });
      setResult(attempt);
      toast.success(
        attempt.passed
          ? `Great job! You passed with ${attempt.scorePercent}%.`
          : `Quiz submitted. You scored ${attempt.scorePercent}%.`
      );
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <SidebarLayout>
        <LoadingSpinner label="Preparing quiz..." />
      </SidebarLayout>
    );
  }

  if (!quiz) {
    return (
      <SidebarLayout>
        <div className="alert alert-danger">Quiz not found.</div>
        <Link to="/quizzes" className="btn btn-lms-outline">Back to Quizzes</Link>
      </SidebarLayout>
    );
  }

  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <SidebarLayout>
      <div style={{ maxWidth: 840 }}>
        <Link
          to="/quizzes"
          className="d-inline-flex align-items-center gap-1 text-muted text-decoration-none small mb-3"
        >
          <IconArrowLeft size={15} />
          <span>Back to Quizzes</span>
        </Link>

        <div className="lms-card p-4 mb-4">
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
            <div>
              <div className="small text-primary fw-medium mb-1">{quiz.courseTitle}</div>
              <h1 className="h4 fw-bold text-dark mb-1">{quiz.title}</h1>
              <p className="small text-muted mb-0">{quiz.description}</p>
            </div>
            {!result && (
              <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 bg-light border fw-bold tabular-nums">
                <IconClock size={16} className={secondsLeft < 60 ? 'text-danger' : 'text-primary'} />
                <span className={secondsLeft < 60 ? 'text-danger' : 'text-dark'}>
                  {formatCountdown(secondsLeft)}
                </span>
              </div>
            )}
          </div>
          {!result && (
            <div className="mt-3">
              <ProgressBar
                value={(answeredCount / quiz.questions.length) * 100}
                label={`${answeredCount} of ${quiz.questions.length} answered`}
              />
            </div>
          )}
        </div>

        {result ? (
          <div className="lms-card p-4 mb-4">
            <div className="text-center pb-4 mb-4 border-bottom">
              <IconCheckCircle
                size={46}
                className={result.passed ? 'text-success mb-2' : 'text-warning mb-2'}
              />
              <h2 className="display-6 fw-bold tabular-nums mb-1">{result.scorePercent}%</h2>
              <div className="mb-2">
                <StatusBadge status={result.passed ? 'PASSED' : 'FAILED'} />
              </div>
              <p className="small text-muted mb-0">
                You answered <strong>{result.correctCount}</strong> out of{' '}
                <strong>{result.totalQuestions}</strong> correctly (Pass threshold: {quiz.passScore}%).
              </p>
            </div>

            <h3 className="h6 fw-bold text-dark mb-3">Answer Review</h3>
            <div className="d-flex flex-column gap-3">
              {quiz.questions.map((q, idx) => {
                const chosen = result.answers[idx];
                const isCorrect = Number(chosen) === Number(q.correctIndex);
                return (
                  <div
                    key={q.id}
                    className={`p-3 rounded-3 border ${
                      isCorrect ? 'border-success bg-success bg-opacity-10' : 'border-danger bg-danger bg-opacity-10'
                    }`}
                  >
                    <div className="fw-semibold small text-dark mb-2">
                      {idx + 1}. {q.question}
                    </div>
                    <div className="small">
                      Your answer: <strong>{q.options[chosen] ?? '—'}</strong>
                    </div>
                    {!isCorrect && (
                      <div className="small text-success fw-medium mt-1">
                        Correct answer: {q.options[q.correctIndex]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <button
                type="button"
                className="btn btn-lms-primary"
                onClick={() => {
                  setResult(null);
                  setAnswers(new Array(quiz.questions.length).fill(null));
                  setSecondsLeft((quiz.timeLimitMinutes || 10) * 60);
                }}
              >
                Retake Quiz
              </button>
              <Link to="/quizzes" className="btn btn-lms-outline">
                Back to Quiz List
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="d-flex flex-column gap-3 mb-4">
              {quiz.questions.map((q, qIdx) => (
                <div key={q.id} className="lms-card p-4">
                  <div className="fw-semibold text-dark mb-3">
                    {qIdx + 1}. {q.question}
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {q.options.map((opt, optIdx) => {
                      const selected = answers[qIdx] === optIdx;
                      return (
                        <label
                          key={optIdx}
                          className={`d-flex align-items-center gap-2 p-3 rounded-3 border ${
                            selected ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'
                          }`}
                          style={{ cursor: 'pointer' }}
                        >
                          <input
                            type="radio"
                            name={`q-${qIdx}`}
                            className="form-check-input mt-0"
                            checked={selected}
                            onChange={() =>
                              setAnswers((prev) => prev.map((v, i) => (i === qIdx ? optIdx : v)))
                            }
                          />
                          <span className="small text-dark">{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-end gap-2">
              <Link to="/quizzes" className="btn btn-lms-outline">Cancel</Link>
              <button type="submit" disabled={submitting} className="btn btn-lms-primary px-4">
                {submitting ? 'Grading Quiz...' : 'Submit Quiz'}
              </button>
            </div>
          </form>
        )}
      </div>
    </SidebarLayout>
  );
}
