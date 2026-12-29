import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, resetDb, logActivity } from './mockStore';

function sanitize(u) {
  const { password: _password, ...rest } = u;
  return rest;
}

export const adminService = {
  async getUsers() {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/admin/users');
      return data;
    }
    await delay(160);
    const db = readDb();
    return db.users.map(sanitize);
  },

  async updateUserRole(userId, role, actorName = 'Admin') {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.put(`/admin/users/${userId}/role`, { role });
      return data;
    }
    await delay(180);
    const db = readDb();
    const user = db.users.find((u) => u.id === userId);
    if (!user) throw new Error('User not found.');
    user.role = role;
    logActivity(db, actorName, `Changed ${user.name}'s role to ${role}`, 'USER');
    writeDb(db);
    return sanitize(user);
  },

  async toggleUserStatus(userId, actorName = 'Admin') {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.put(`/admin/users/${userId}/status`);
      return data;
    }
    await delay(180);
    const db = readDb();
    const user = db.users.find((u) => u.id === userId);
    if (!user) throw new Error('User not found.');
    user.status = user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    logActivity(db, actorName, `Marked ${user.name} as ${user.status}`, 'USER');
    writeDb(db);
    return sanitize(user);
  },

  async getPlatformStats() {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/admin/stats');
      return data;
    }
    await delay(160);
    const db = readDb();
    const publishedCourses = db.courses.filter((c) => c.status === 'PUBLISHED').length;
    const pendingCourses = db.courses.filter((c) => c.status === 'PENDING_REVIEW').length;
    const totalStudents = db.users.filter((u) => u.role === 'STUDENT').length;
    const totalInstructors = db.users.filter((u) => u.role === 'INSTRUCTOR').length;
    const totalEnrollments = db.courses.reduce((sum, c) => sum + (c.enrolledCount || 0), 0);
    const categoryBreakdown = db.courses.reduce((acc, c) => {
      acc[c.category] = (acc[c.category] || 0) + (c.enrolledCount || 0);
      return acc;
    }, {});

    return {
      totalUsers: db.users.length,
      totalStudents,
      totalInstructors,
      totalCourses: db.courses.length,
      publishedCourses,
      pendingCourses,
      totalEnrollments,
      certificatesIssued: db.certificates.length,
      feedbackCount: db.feedback.length,
      avgRating: db.feedback.length
        ? (
            db.feedback.reduce((sum, f) => sum + Number(f.rating), 0) / db.feedback.length
          ).toFixed(1)
        : '—',
      categoryBreakdown,
    };
  },

  async getActivityLogs() {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/admin/logs');
      return data;
    }
    await delay(120);
    const db = readDb();
    return db.activityLogs;
  },

  async resetDemoData() {
    await delay(200);
    resetDb();
    return true;
  },
};
