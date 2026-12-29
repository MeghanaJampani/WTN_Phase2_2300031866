import apiClient, { USE_MOCK_DATA, delay } from './apiClient';
import { readDb, writeDb, logActivity } from './mockStore';

export const assignmentService = {
  async getAssignments({ courseId } = {}) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.get('/assignments', { params: { courseId } });
      return data;
    }

    await delay(180);
    const db = readDb();
    let list = db.assignments.map((a) => ({
      ...a,
      courseTitle:
        db.courses.find((c) => Number(c.id) === Number(a.courseId))?.title || 'Unknown Course',
    }));
    if (courseId && courseId !== 'ALL') {
      list = list.filter((a) => String(a.courseId) === String(courseId));
    }
    return list;
  },

  async createAssignment(payload, actor) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post('/assignments', payload);
      return data;
    }

    await delay(220);
    const db = readDb();
    const newItem = {
      id: `asg-${Date.now()}`,
      courseId: Number(payload.courseId),
      title: payload.title.trim(),
      dueDate: payload.dueDate,
      maxScore: Number(payload.maxScore),
      instructions: payload.instructions.trim(),
      createdBy: actor?.id || 'usr-instructor-1',
      createdAt: new Date().toISOString().slice(0, 10),
      submissions: [],
    };
    db.assignments.unshift(newItem);
    logActivity(db, actor?.name || 'Instructor', `Created assignment "${newItem.title}"`, 'ASSIGNMENT');
    writeDb(db);
    return newItem;
  },

  async submitAssignment({ assignmentId, student, submissionUrl, notes }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.post(`/assignments/${assignmentId}/submissions`, {
        submissionUrl,
        notes,
      });
      return data;
    }

    await delay(250);
    const db = readDb();
    const assignment = db.assignments.find((a) => a.id === assignmentId);
    if (!assignment) throw new Error('Assignment not found.');

    assignment.submissions = assignment.submissions || [];
    const existingIdx = assignment.submissions.findIndex((s) => s.studentId === student.id);
    const submission = {
      id: `sub-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      submissionUrl: submissionUrl.trim(),
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
      status: 'SUBMITTED',
      grade: null,
      feedback: '',
    };

    if (existingIdx >= 0) {
      assignment.submissions[existingIdx] = {
        ...assignment.submissions[existingIdx],
        ...submission,
      };
    } else {
      assignment.submissions.push(submission);
    }
    logActivity(db, student.name, `Submitted assignment "${assignment.title}"`, 'ASSIGNMENT');
    writeDb(db);
    return submission;
  },

  async gradeSubmission({ assignmentId, submissionId, grade, feedback, instructorName }) {
    if (!USE_MOCK_DATA) {
      const { data } = await apiClient.put(
        `/assignments/${assignmentId}/submissions/${submissionId}/grade`,
        { grade, feedback }
      );
      return data;
    }

    await delay(220);
    const db = readDb();
    const assignment = db.assignments.find((a) => a.id === assignmentId);
    if (!assignment) throw new Error('Assignment not found.');
    const sub = (assignment.submissions || []).find((s) => s.id === submissionId);
    if (!sub) throw new Error('Submission not found.');

    sub.grade = Number(grade);
    sub.feedback = feedback.trim();
    sub.status = 'GRADED';
    logActivity(
      db,
      instructorName || 'Instructor',
      `Graded ${sub.studentName}'s submission for "${assignment.title}" (${sub.grade}/${assignment.maxScore})`,
      'ASSIGNMENT'
    );
    writeDb(db);
    return sub;
  },
};
