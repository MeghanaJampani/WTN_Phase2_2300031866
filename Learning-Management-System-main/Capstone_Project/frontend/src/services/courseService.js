import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';
import { COURSE_GRADIENTS } from './mockData';

/**
 * Matches backend/course-service CourseController endpoints:
 *   GET    /api/courses
 *   GET    /api/courses/{id}
 *   POST   /api/courses
 *   PUT    /api/courses/{id}
 *   DELETE /api/courses/{id}
 */
export const courseService = {
  async getAllCourses(params = {}) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/courses', { params });
      return data;
    }

    await delay(180);
    const db = readDb();
    let list = [...db.courses];

    if (params.status && params.status !== 'ALL') {
      list = list.filter((c) => c.status === params.status);
    }
    if (params.instructorId) {
      list = list.filter((c) => c.instructorId === params.instructorId);
    }
    if (params.category && params.category !== 'ALL') {
      list = list.filter((c) => c.category === params.category);
    }
    if (params.level && params.level !== 'ALL') {
      list = list.filter((c) => c.level === params.level);
    }
    if (params.search?.trim()) {
      const q = params.search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.instructorName.toLowerCase().includes(q)
      );
    }
    if (params.sort === 'rating') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (params.sort === 'popular') {
      list.sort((a, b) => (b.enrolledCount || 0) - (a.enrolledCount || 0));
    } else if (params.sort === 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  },

  async getCourseById(courseId) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get(`/courses/${courseId}`);
      return data;
    }

    await delay(140);
    const db = readDb();
    const course = db.courses.find((c) => String(c.id) === String(courseId));
    if (!course) throw new Error('Course not found.');
    return course;
  },

  async createCourse(payload, actor) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/courses', {
        title: payload.title,
        description: payload.description,
        category: payload.category,
        level: payload.level?.toUpperCase(),
        duration: payload.duration,
        instructorName: actor?.name,
        instructorId: actor?.id,
        status: payload.status || 'PUBLISHED',
        price: 0,
      });
      return data;
    }

    await delay(260);
    const db = readDb();
    const maxId = db.courses.reduce((max, c) => Math.max(max, Number(c.id) || 0), 0);
    const newCourse = {
      id: maxId + 1,
      title: payload.title.trim(),
      description: payload.description.trim(),
      category: payload.category,
      level: payload.level,
      price: 0,
      duration: payload.duration.trim(),
      rating: 4.8,
      reviewCount: 0,
      enrolledCount: 0,
      status: payload.status || 'PUBLISHED',
      instructorId: actor?.id || 'usr-instructor-1',
      instructorName: actor?.name || 'Dr. Priya Nair',
      gradient: COURSE_GRADIENTS[maxId % COURSE_GRADIENTS.length],
      updatedAt: new Date().toISOString().slice(0, 10),
      outcomes:
        payload.outcomes?.length > 0
          ? payload.outcomes
          : [
              'Understand core fundamentals and industry patterns',
              'Build hands-on projects with guided feedback',
              'Earn a verified completion certificate',
            ],
      materials: [
        {
          id: `mat-${maxId + 1}-1`,
          module: 'Module 1: Getting Started',
          title: 'Welcome & Course Roadmap',
          type: 'VIDEO',
          duration: '10 min',
          content:
            'Overview of course objectives, required tools, and how to earn your certificate of completion.',
          resourceName: 'course-syllabus.pdf',
        },
      ],
    };

    db.courses.unshift(newCourse);
    logActivity(db, actor?.name || 'Instructor', `Created course "${newCourse.title}"`, 'COURSE');
    writeDb(db);
    return newCourse;
  },

  async updateCourse(courseId, payload, actorName = 'Instructor') {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.put(`/courses/${courseId}`, payload);
      return data;
    }

    await delay(220);
    const db = readDb();
    const idx = db.courses.findIndex((c) => String(c.id) === String(courseId));
    if (idx === -1) throw new Error('Course not found.');
    db.courses[idx] = {
      ...db.courses[idx],
      ...payload,
      price: 0,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    logActivity(db, actorName, `Updated course "${db.courses[idx].title}"`, 'COURSE');
    writeDb(db);
    return db.courses[idx];
  },

  async deleteCourse(courseId, actorName = 'Admin') {
    if (!USE_MOCK_DATA) {
      await apiClient.delete(`/courses/${courseId}`);
      return true;
    }

    await delay(200);
    const db = readDb();
    const target = db.courses.find((c) => String(c.id) === String(courseId));
    db.courses = db.courses.filter((c) => String(c.id) !== String(courseId));
    db.enrollments = db.enrollments.filter((e) => String(e.courseId) !== String(courseId));
    if (target) {
      logActivity(db, actorName, `Deleted course "${target.title}"`, 'COURSE');
    }
    writeDb(db);
    return true;
  },

  async addMaterial(courseId, material, actorName = 'Instructor') {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post(`/courses/${courseId}/materials`, material);
      return data;
    }

    await delay(220);
    const db = readDb();
    const course = db.courses.find((c) => String(c.id) === String(courseId));
    if (!course) throw new Error('Course not found.');
    const newMat = {
      id: `mat-${courseId}-${Date.now()}`,
      module: material.module?.trim() || 'Module 1: Core Concepts',
      title: material.title.trim(),
      type: material.type,
      duration: material.duration.trim(),
      content: material.content.trim(),
      resourceName: material.resourceName?.trim() || '',
    };
    course.materials = course.materials || [];
    course.materials.push(newMat);
    course.updatedAt = new Date().toISOString().slice(0, 10);
    logActivity(db, actorName, `Added learning material "${newMat.title}" to "${course.title}"`, 'COURSE');
    writeDb(db);
    return newMat;
  },
};
