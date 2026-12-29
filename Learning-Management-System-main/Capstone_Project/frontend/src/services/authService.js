import apiClient, { USE_MOCK_DATA, TOKEN_STORAGE_KEY, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';

const USER_STORAGE_KEY = 'learnsphere_current_user';

function sanitizeUser(user) {
  if (!user) return null;
  const { password: _password, ...safe } = user;
  return safe;
}

export const authService = {
  async login({ email, password }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/auth/login', { email, password });
      if (data.token) localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      if (data.user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
      return data;
    }

    await delay(300);
    const db = readDb();
    const match = db.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!match) {
      throw new Error('No account found with that email address.');
    }
    if (match.status === 'SUSPENDED') {
      throw new Error('This account has been suspended. Please contact an administrator.');
    }
    if (match.password !== password) {
      throw new Error('Incorrect password. For demo accounts use Password123.');
    }

    const safeUser = sanitizeUser(match);
    const fakeToken = `mock-jwt.${btoa(safeUser.id)}.signature`;
    localStorage.setItem(TOKEN_STORAGE_KEY, fakeToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
    return { token: fakeToken, user: safeUser };
  },

  async register({ name, email, password, role = 'STUDENT' }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/auth/register', { name, email, password, role });
      if (data.token) localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      if (data.user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
      return data;
    }

    await delay(350);
    const db = readDb();
    const exists = db.users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `usr-${role.toLowerCase()}-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      status: 'ACTIVE',
      title: role === 'INSTRUCTOR' ? 'Course Instructor' : 'Learner',
      bio: 'New LearnSphere member.',
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    db.users.push(newUser);
    logActivity(db, newUser.name, `Registered as ${role.toLowerCase()}`, 'USER');
    writeDb(db);

    const safeUser = sanitizeUser(newUser);
    const fakeToken = `mock-jwt.${btoa(safeUser.id)}.signature`;
    localStorage.setItem(TOKEN_STORAGE_KEY, fakeToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
    return { token: fakeToken, user: safeUser };
  },

  getStoredUser() {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async updateProfile(userId, { name, title, bio }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.put(`/users/${userId}`, {
        fullName: name,
        title,
        bio,
      });
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data));
      return data;
    }

    await delay(220);
    const db = readDb();
    const user = db.users.find((u) => u.id === userId);
    if (!user) throw new Error('User not found.');
    user.name = name.trim();
    user.title = title.trim();
    user.bio = bio.trim();
    logActivity(db, user.name, 'Updated profile information', 'USER');
    writeDb(db);
    const safeUser = sanitizeUser(user);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
    return safeUser;
  },

  async logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    return true;
  },
};
