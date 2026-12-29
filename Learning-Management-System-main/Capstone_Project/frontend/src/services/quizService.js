import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';

export const quizService = {
  async getQuizzes() {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/quizzes');
      return data;
    }

    await delay(160);
    const db = readDb();
    return db.quizzes.map((q) => ({
      ...q,
      courseTitle:
        db.courses.find((c) => Number(c.id) === Number(q.courseId))?.title || 'Unknown Course',
    }));
  },

  async getQuizById(quizId) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get(`/quizzes/${quizId}`);
      return data;
    }

    await delay(140);
    const db = readDb();
    const quiz = db.quizzes.find((q) => q.id === quizId);
    if (!quiz) throw new Error('Quiz not found.');
    return {
      ...quiz,
      courseTitle:
        db.courses.find((c) => Number(c.id) === Number(quiz.courseId))?.title || 'Unknown Course',
    };
  },

  async getAttemptsByUser(userId) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get(`/quizzes/attempts/user/${userId}`);
      return data;
    }

    await delay(140);
    const db = readDb();
    return db.quizAttempts.filter((a) => a.userId === userId);
  },

  async submitQuizAttempt({ quizId, user, answers }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post(`/quizzes/${quizId}/attempts`, { answers });
      return data;
    }

    await delay(260);
    const db = readDb();
    const quiz = db.quizzes.find((q) => q.id === quizId);
    if (!quiz) throw new Error('Quiz not found.');

    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (Number(answers[idx]) === Number(q.correctIndex)) correctCount += 1;
    });
    const totalQuestions = quiz.questions.length;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercent >= quiz.passScore;

    const attempt = {
      id: `att-${Date.now()}`,
      quizId,
      courseId: quiz.courseId,
      userId: user.id,
      scorePercent,
      correctCount,
      totalQuestions,
      passed,
      answers,
      submittedAt: new Date().toISOString(),
    };
    db.quizAttempts.unshift(attempt);
    logActivity(
      db,
      user.name,
      `Completed quiz "${quiz.title}" with ${scorePercent}%`,
      'QUIZ'
    );
    writeDb(db);
    return attempt;
  },

  async createQuiz(payload, actor) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/quizzes', payload);
      return data;
    }

    await delay(240);
    const db = readDb();
    const newQuiz = {
      id: `quiz-${Date.now()}`,
      courseId: Number(payload.courseId),
      title: payload.title.trim(),
      description: payload.description?.trim() || 'Course knowledge assessment.',
      timeLimitMinutes: Number(payload.timeLimitMinutes),
      passScore: Number(payload.passScore),
      createdBy: actor?.id || 'usr-instructor-1',
      questions: payload.questions.map((q, idx) => ({
        id: `q-${Date.now()}-${idx}`,
        question: q.question.trim(),
        options: q.options.map((o) => o.trim()),
        correctIndex: Number(q.correctIndex),
      })),
    };
    db.quizzes.unshift(newQuiz);
    logActivity(db, actor?.name || 'Instructor', `Published quiz "${newQuiz.title}"`, 'QUIZ');
    writeDb(db);
    return newQuiz;
  },
};
