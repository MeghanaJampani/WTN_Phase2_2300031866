import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';

function computeProgress(enrollment, course) {
  const total = course?.materials?.length || 0;
  if (total === 0) return 0;
  const completed = (enrollment?.completedMaterialIds || []).filter((id) =>
    course.materials.some((m) => m.id === id)
  ).length;
  return Math.round((completed / total) * 100);
}

export const enrollmentService = {
  async getEnrollmentsByUser(userId) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get(`/enrollments/user/${userId}`);
      return data;
    }

    await delay(160);
    const db = readDb();
    return db.enrollments
      .filter((e) => e.userId === userId)
      .map((enrollment) => {
        const course = db.courses.find((c) => Number(c.id) === Number(enrollment.courseId));
        return {
          ...enrollment,
          course,
          progress: computeProgress(enrollment, course),
        };
      })
      .filter((e) => Boolean(e.course));
  },

  async isEnrolled(userId, courseId) {
    if (!userId) return false;
    const list = await this.getEnrollmentsByUser(userId);
    return list.some((e) => Number(e.courseId) === Number(courseId));
  },

  async enrollInCourse({ user, courseId }) {
    if (!user || !user.id) {
      throw new Error('Please log in as a student to enroll in this course.');
    }
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/enrollments', {
        courseId: Number(courseId),
      });
      return data;
    }

    await delay(200);
    const db = readDb();
    const course = db.courses.find((c) => Number(c.id) === Number(courseId));
    if (!course) throw new Error('Course not found.');
    const existing = db.enrollments.find(
      (e) => e.userId === user.id && Number(e.courseId) === Number(courseId)
    );
    if (existing) {
      return {
        ...existing,
        course,
        progress: computeProgress(existing, course),
        alreadyEnrolled: true,
        message: 'Already enrolled in this course.',
      };
    }

    const newEnrollment = {
      id: `enr-${Date.now()}`,
      userId: user.id,
      courseId: Number(courseId),
      status: 'ACTIVE',
      enrolledAt: new Date().toISOString().slice(0, 10),
      completedMaterialIds: [],
      lastAccessedAt: new Date().toISOString().slice(0, 10),
    };
    db.enrollments.push(newEnrollment);
    course.enrolledCount = (course.enrolledCount || 0) + 1;
    logActivity(db, user.name, `Enrolled (FREE) in "${course.title}"`, 'ENROLLMENT');
    writeDb(db);
    return {
      ...newEnrollment,
      course,
      progress: 0,
      alreadyEnrolled: false,
      message: 'Successfully Enrolled!',
    };
  },

  async unenroll(userId, courseId) {
    if (!USE_MOCK_DATA) {
      await apiClient.delete(`/enrollments/${userId}/${courseId}`);
      return true;
    }

    await delay(180);
    const db = readDb();
    db.enrollments = db.enrollments.filter(
      (e) => !(e.userId === userId && Number(e.courseId) === Number(courseId))
    );
    writeDb(db);
    return true;
  },

  async toggleMaterialComplete({ user, courseId, materialId }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/enrollments/progress', {
        userId: user.id,
        courseId,
        materialId,
      });
      return data;
    }

    await delay(150);
    const db = readDb();
    const course = db.courses.find((c) => Number(c.id) === Number(courseId));
    let enrollment = db.enrollments.find(
      (e) => e.userId === user.id && Number(e.courseId) === Number(courseId)
    );
    if (!enrollment) {
      throw new Error('Please enroll in this course to track lesson progress.');
    }

    const set = new Set(enrollment.completedMaterialIds || []);
    if (set.has(materialId)) {
      set.delete(materialId);
    } else {
      set.add(materialId);
    }
    enrollment.completedMaterialIds = Array.from(set);
    enrollment.lastAccessedAt = new Date().toISOString().slice(0, 10);

    const progress = computeProgress(enrollment, course);
    if (progress === 100) {
      const alreadyIssued = db.certificates.some(
        (c) => c.userId === user.id && Number(c.courseId) === Number(courseId)
      );
      if (!alreadyIssued) {
        const code = `LS-${new Date().getFullYear()}-${String(course.category).slice(0, 4).toUpperCase().replace(/[^A-Z]/g, 'X')}-${Math.floor(1000 + Math.random() * 9000)}`;
        db.certificates.unshift({
          id: code,
          userId: user.id,
          recipientName: user.name,
          courseId: Number(courseId),
          courseTitle: course.title,
          instructorName: course.instructorName,
          issuedAt: new Date().toISOString().slice(0, 10),
          gradeLabel: 'Completed (100%)',
          status: 'VERIFIED',
        });
        logActivity(db, user.name, `Earned certificate for "${course.title}"`, 'CERTIFICATE');
      }
    }

    writeDb(db);
    return {
      ...enrollment,
      course,
      progress,
    };
  },

  async getAllEnrollments() {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/enrollments');
      return data;
    }
    await delay(140);
    const db = readDb();
    return db.enrollments;
  },
};
