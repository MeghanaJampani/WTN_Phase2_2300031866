// Reusable form validation helpers

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const URL_REGEX = /^https?:\/\/.+/i;

export function isRequired(value) {
  return String(value ?? '').trim().length > 0;
}

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email ?? '').trim());
}

export function isValidUrl(url) {
  if (!url || !String(url).trim()) return true;
  return URL_REGEX.test(String(url).trim());
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  if (!isRequired(email)) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!isRequired(password)) {
    errors.password = 'Password is required.';
  } else if (String(password).length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function validateRegisterForm({ name, email, password, confirmPassword, role, agreeTerms }) {
  const errors = {};
  if (!isRequired(name) || name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }
  if (!isRequired(email)) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isRequired(password)) {
    errors.password = 'Password is required.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!/[A-Z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Include at least one uppercase letter and one number.';
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!['STUDENT', 'INSTRUCTOR'].includes(role)) {
    errors.role = 'Please select a valid account role.';
  }
  if (!agreeTerms) {
    errors.agreeTerms = 'You must accept the terms and conditions.';
  }
  return errors;
}

export function validateCourseForm({ title, description, category, level, duration }) {
  const errors = {};
  if (!isRequired(title) || title.trim().length < 4) {
    errors.title = 'Course title must be at least 4 characters.';
  }
  if (!isRequired(description) || description.trim().length < 20) {
    errors.description = 'Description must be at least 20 characters.';
  }
  if (!isRequired(category)) {
    errors.category = 'Category is required.';
  }
  if (!isRequired(level)) {
    errors.level = 'Difficulty level is required.';
  }
  if (!isRequired(duration)) {
    errors.duration = 'Estimated duration is required (e.g., 12 hours).';
  }
  return errors;
}

export function validateAssignmentForm({ courseId, title, dueDate, maxScore, instructions }) {
  const errors = {};
  if (!isRequired(courseId)) errors.courseId = 'Please select a course.';
  if (!isRequired(title) || title.trim().length < 4) {
    errors.title = 'Title must be at least 4 characters.';
  }
  if (!isRequired(dueDate)) errors.dueDate = 'Due date is required.';
  const score = Number(maxScore);
  if (!maxScore || Number.isNaN(score) || score < 1 || score > 1000) {
    errors.maxScore = 'Max score must be between 1 and 1000.';
  }
  if (!isRequired(instructions) || instructions.trim().length < 15) {
    errors.instructions = 'Provide clear instructions (at least 15 characters).';
  }
  return errors;
}

export function validateSubmissionForm({ submissionUrl, notes }) {
  const errors = {};
  if (!isRequired(submissionUrl) && !isRequired(notes)) {
    errors.notes = 'Provide a submission link or written response.';
  }
  if (isRequired(submissionUrl) && !isValidUrl(submissionUrl)) {
    errors.submissionUrl = 'URL must start with http:// or https://';
  }
  if (isRequired(notes) && notes.trim().length < 10) {
    errors.notes = 'Notes should be at least 10 characters long.';
  }
  return errors;
}

export function validateFeedbackForm({ courseId, rating, category, comment }) {
  const errors = {};
  if (!isRequired(courseId)) errors.courseId = 'Please choose a course.';
  const r = Number(rating);
  if (!r || r < 1 || r > 5) errors.rating = 'Select a star rating between 1 and 5.';
  if (!isRequired(category)) errors.category = 'Select a feedback category.';
  if (!isRequired(comment) || comment.trim().length < 12) {
    errors.comment = 'Please share at least 12 characters of feedback.';
  }
  return errors;
}

export function validateMaterialForm({ title, type, duration, content }) {
  const errors = {};
  if (!isRequired(title) || title.trim().length < 3) {
    errors.title = 'Lesson title must be at least 3 characters.';
  }
  if (!isRequired(type)) errors.type = 'Select a material type.';
  if (!isRequired(duration)) errors.duration = 'Enter duration (e.g., 15 min).';
  if (!isRequired(content) || content.trim().length < 10) {
    errors.content = 'Add summary notes or content (min 10 characters).';
  }
  return errors;
}

export function validateQuizForm({ courseId, title, timeLimitMinutes, passScore, questions }) {
  const errors = {};
  if (!isRequired(courseId)) errors.courseId = 'Please select a course.';
  if (!isRequired(title) || title.trim().length < 4) errors.title = 'Quiz title must be at least 4 characters.';
  if (!timeLimitMinutes || Number(timeLimitMinutes) < 1 || Number(timeLimitMinutes) > 180) {
    errors.timeLimitMinutes = 'Time limit must be between 1 and 180 minutes.';
  }
  if (passScore === '' || Number(passScore) < 1 || Number(passScore) > 100) {
    errors.passScore = 'Pass score must be between 1 and 100%.';
  }
  if (!Array.isArray(questions) || questions.length === 0) {
    errors.questions = 'Add at least one question.';
  } else {
    const invalid = questions.some(
      (q) => !isRequired(q.question) || q.options.some((opt) => !isRequired(opt))
    );
    if (invalid) errors.questions = 'Every question and all 4 options must be filled in.';
  }
  return errors;
}
