import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';

export const feedbackService = {
  async getFeedback({ courseId } = {}) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/feedback', { params: { courseId } });
      return data;
    }

    await delay(150);
    const db = readDb();
    let list = db.feedback.map((f) => ({
      ...f,
      courseTitle:
        db.courses.find((c) => Number(c.id) === Number(f.courseId))?.title || 'Platform',
    }));
    if (courseId && courseId !== 'ALL') {
      list = list.filter((f) => String(f.courseId) === String(courseId));
    }
    return list;
  },

  async submitFeedback({ courseId, rating, category, comment, user }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/feedback', {
        courseId,
        rating,
        category,
        comment,
      });
      return data;
    }

    await delay(230);
    const db = readDb();
    const newFeedback = {
      id: `fb-${Date.now()}`,
      courseId: Number(courseId),
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      rating: Number(rating),
      category,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    db.feedback.unshift(newFeedback);

    // Recalculate course average rating
    const course = db.courses.find((c) => Number(c.id) === Number(courseId));
    if (course) {
      const courseFeedback = db.feedback.filter((f) => Number(f.courseId) === Number(courseId));
      const avg =
        courseFeedback.reduce((sum, f) => sum + Number(f.rating), 0) / courseFeedback.length;
      course.rating = Number(avg.toFixed(1));
      course.reviewCount = (course.reviewCount || 0) + 1;
      logActivity(db, user.name, `Submitted ${rating}-star feedback for "${course.title}"`, 'FEEDBACK');
    }

    writeDb(db);
    return newFeedback;
  },

  async deleteFeedback(feedbackId, actorName = 'Admin') {
    if (!USE_MOCK_DATA) {
      await apiClient.delete(`/feedback/${feedbackId}`);
      return true;
    }

    await delay(160);
    const db = readDb();
    db.feedback = db.feedback.filter((f) => f.id !== feedbackId);
    logActivity(db, actorName, 'Removed a feedback entry during moderation', 'FEEDBACK');
    writeDb(db);
    return true;
  },
};
