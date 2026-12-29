import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';

export const certificateService = {
  async getCertificatesByUser(userId) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get(`/certificates/user/${userId}`);
      return data;
    }

    await delay(150);
    const db = readDb();
    return db.certificates.filter((c) => c.userId === userId);
  },

  async getAllCertificates() {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/certificates');
      return data;
    }

    await delay(150);
    const db = readDb();
    return db.certificates;
  },

  async verifyCertificate(certificateId) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get(`/certificates/verify/${certificateId}`);
      return data;
    }

    await delay(200);
    const db = readDb();
    const match = db.certificates.find(
      (c) => c.id.toLowerCase() === certificateId.trim().toLowerCase()
    );
    if (!match) throw new Error('No verified certificate found with that ID.');
    return match;
  },

  async issueCertificate({ user, courseId }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/certificates', { userId: user.id, courseId });
      return data;
    }

    await delay(220);
    const db = readDb();
    const existing = db.certificates.find(
      (c) => c.userId === user.id && Number(c.courseId) === Number(courseId)
    );
    if (existing) return existing;

    const course = db.courses.find((c) => Number(c.id) === Number(courseId));
    if (!course) throw new Error('Course not found.');
    const code = `LS-${new Date().getFullYear()}-${String(course.category).slice(0, 4).toUpperCase().replace(/[^A-Z]/g, 'X')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const cert = {
      id: code,
      userId: user.id,
      recipientName: user.name,
      courseId: Number(courseId),
      courseTitle: course.title,
      instructorName: course.instructorName,
      issuedAt: new Date().toISOString().slice(0, 10),
      gradeLabel: 'Completed (100%)',
      status: 'VERIFIED',
    };
    db.certificates.unshift(cert);
    logActivity(db, user.name, `Issued certificate ${code} for "${course.title}"`, 'CERTIFICATE');
    writeDb(db);
    return cert;
  },
};
