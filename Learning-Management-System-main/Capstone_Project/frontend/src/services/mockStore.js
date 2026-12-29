import {
  MOCK_USERS,
  MOCK_COURSES,
  MOCK_ENROLLMENTS,
  MOCK_ASSIGNMENTS,
  MOCK_QUIZZES,
  MOCK_QUIZ_ATTEMPTS,
  MOCK_CERTIFICATES,
  MOCK_FEEDBACK,
  MOCK_ACTIVITY_LOGS,
} from './mockData';

const STORE_KEY = 'learnsphere_mock_db_v2';

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

export function createInitialDb() {
  return clone({
    users: MOCK_USERS,
    courses: MOCK_COURSES,
    enrollments: MOCK_ENROLLMENTS,
    assignments: MOCK_ASSIGNMENTS,
    quizzes: MOCK_QUIZZES,
    quizAttempts: MOCK_QUIZ_ATTEMPTS,
    certificates: MOCK_CERTIFICATES,
    feedback: MOCK_FEEDBACK,
    activityLogs: MOCK_ACTIVITY_LOGS,
  });
}

export function readDb() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const fresh = createInitialDb();
      localStorage.setItem(STORE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return JSON.parse(raw);
  } catch {
    return createInitialDb();
  }
}

export function writeDb(db) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn('Unable to persist mock DB:', err);
  }
  return db;
}

export function resetDb() {
  const fresh = createInitialDb();
  writeDb(fresh);
  return fresh;
}

export function logActivity(db, actor, action, type = 'INFO') {
  db.activityLogs.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    actor,
    action,
    type,
    timestamp: new Date().toISOString(),
  });
  db.activityLogs = db.activityLogs.slice(0, 40);
}
