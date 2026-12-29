-- =============================================================================
-- LearnSphere LMS — Development Sample Seed Data (All 8 Microservice DBs)
-- NOTE: Intended for local development ONLY. Uses placeholder BCrypt hashes
--       (replace via Spring Security PasswordEncoder before real login tests).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. AuthService (lms_auth_db)
-- -----------------------------------------------------------------------------
USE lms_auth_db;

INSERT INTO roles (id, name, description) VALUES
  (1, 'STUDENT',    'Learner who can enroll in courses, submit assignments, take quizzes, and earn certificates'),
  (2, 'INSTRUCTOR', 'Faculty member who authors courses, lessons, assignments, and quizzes and grades submissions'),
  (3, 'ADMIN',      'Platform administrator who manages users, moderates courses/feedback, and views analytics')
ON DUPLICATE KEY UPDATE description = VALUES(description);

-- Placeholder BCrypt hash format ($2a$10$...) — generate real hashes via Spring BCryptPasswordEncoder
INSERT INTO auth_users (id, email, password_hash, status, email_verified) VALUES
  (1, 'student@learnsphere.demo',     '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5E0tK5a2wS8n8u1W0hG2oF8w8cK2a', 'ACTIVE', TRUE),
  (2, 'maya.patel@learnsphere.demo',  '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5E0tK5a2wS8n8u1W0hG2oF8w8cK2a', 'ACTIVE', TRUE),
  (3, 'instructor@learnsphere.demo',  '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5E0tK5a2wS8n8u1W0hG2oF8w8cK2a', 'ACTIVE', TRUE),
  (4, 'daniel.kim@learnsphere.demo',  '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5E0tK5a2wS8n8u1W0hG2oF8w8cK2a', 'ACTIVE', TRUE),
  (5, 'admin@learnsphere.demo',       '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5E0tK5a2wS8n8u1W0hG2oF8w8cK2a', 'ACTIVE', TRUE)
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT IGNORE INTO user_roles (auth_user_id, role_id) VALUES
  (1, 1),
  (2, 1),
  (3, 2),
  (4, 2),
  (5, 3);

-- -----------------------------------------------------------------------------
-- 2. UserService (lms_user_db)
-- -----------------------------------------------------------------------------
USE lms_user_db;

INSERT INTO users (id, auth_user_id, email, full_name, role_name, status, title, bio, joined_at) VALUES
  (1, 1, 'student@learnsphere.demo',    'Aarav Mehta',      'STUDENT',    'ACTIVE', 'Full-Stack Learner',             'CS undergraduate focused on React, Spring Boot, and cloud fundamentals.', '2026-01-12'),
  (2, 2, 'maya.patel@learnsphere.demo', 'Maya Patel',       'STUDENT',    'ACTIVE', 'Data Analyst',                   'Transitioning into machine learning and analytics engineering.',           '2026-02-04'),
  (3, 3, 'instructor@learnsphere.demo', 'Dr. Priya Nair',   'INSTRUCTOR', 'ACTIVE', 'Principal Software Architect',   '12+ years building Spring Boot microservices and React platforms.',        '2025-11-05'),
  (4, 4, 'daniel.kim@learnsphere.demo', 'Prof. Daniel Kim', 'INSTRUCTOR', 'ACTIVE', 'Staff Data Scientist',           'Teaches applied statistics, Python pipelines, and ML engineering.',        '2025-12-01'),
  (5, 5, 'admin@learnsphere.demo',      'Sofia Rodriguez',  'ADMIN',      'ACTIVE', 'Platform Administrator',         'Oversees course quality, user governance, and LMS analytics.',             '2025-10-01')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

INSERT INTO user_preferences (user_id, language, timezone, email_notifications, push_notifications) VALUES
  (1, 'en', 'Asia/Kolkata', TRUE, TRUE),
  (2, 'en', 'UTC',          TRUE, FALSE),
  (3, 'en', 'Asia/Kolkata', TRUE, TRUE),
  (4, 'en', 'America/New_York', TRUE, TRUE),
  (5, 'en', 'UTC',          TRUE, TRUE)
ON DUPLICATE KEY UPDATE timezone = VALUES(timezone);

-- -----------------------------------------------------------------------------
-- 3. CourseService (lms_course_db)
-- -----------------------------------------------------------------------------
USE lms_course_db;

INSERT INTO courses (id, title, description, category, level, price, duration, instructor_name, instructor_id, status, enrolled_count, rating) VALUES
  (1, 'Spring Boot & Microservices Mastery',
      'Design, build, and deploy production-ready REST APIs with Spring Boot, JPA, JWT Security, Docker, and MySQL.',
      'Backend', 'INTERMEDIATE', 0.00, '14 hours', 'Dr. Priya Nair', '3', 'PUBLISHED', 684, 4.80),
  (2, 'Modern React JS & Frontend Architecture',
      'Master React hooks, React Router, reusable component systems, Bootstrap layouts, and clean Axios service layers.',
      'Frontend', 'BEGINNER', 0.00, '11 hours', 'Dr. Priya Nair', '3', 'PUBLISHED', 930, 4.90),
  (3, 'Data Science & Python Analytics',
      'Analyze real-world datasets with Python, pandas, visualization principles, exploratory statistics, and storytelling.',
      'Data Science', 'INTERMEDIATE', 0.00, '16 hours', 'Prof. Daniel Kim', '4', 'PUBLISHED', 512, 4.70),
  (4, 'SQL & Relational Database Design',
      'Master normalization, indexing, joins, transactions, and query optimization for enterprise microservices.',
      'Backend', 'BEGINNER', 0.00, '8 hours', 'Prof. Daniel Kim', '4', 'PENDING_REVIEW', 340, 4.70)
ON DUPLICATE KEY UPDATE description = VALUES(description);

INSERT IGNORE INTO course_outcomes (id, course_id, outcome_text, display_order) VALUES
  (1, 1, 'Architect clean controller, service, repository, and DTO layers in Spring Boot', 1),
  (2, 1, 'Persist relational data safely using Spring Data JPA and MySQL', 2),
  (3, 2, 'Build modular responsive interfaces with React and Bootstrap 5', 1),
  (4, 2, 'Decouple UI views from REST API calls using an Axios service layer', 2),
  (5, 3, 'Perform exploratory data analysis and clean messy datasets with pandas', 1);

INSERT IGNORE INTO feedback (id, course_id, user_id, user_name, user_role, rating, category, comment) VALUES
  (1, 2, 1, 'Aarav Mehta', 'STUDENT', 5, 'Course Content',
      'The Axios service layer walkthrough made connecting React to Spring Boot feel effortless.'),
  (2, 1, 2, 'Maya Patel',  'STUDENT', 5, 'Instructor',
      'Dr. Nair explains microservice boundaries and JPA relationships with crystal clarity.'),
  (3, 3, 1, 'Aarav Mehta', 'STUDENT', 4, 'Learning Experience',
      'Strong practical examples throughout. Adding one more quiz on hypothesis testing would be great.');

-- -----------------------------------------------------------------------------
-- 4. ContentService (lms_content_db)
-- -----------------------------------------------------------------------------
USE lms_content_db;

INSERT INTO lessons (id, course_id, module_title, title, description, display_order, duration_minutes, is_preview, status) VALUES
  (1, 1, 'Module 1: Foundations',      'Course Overview & Microservices Architecture', 'Learn how services own independent MySQL databases.', 1, 12, TRUE,  'PUBLISHED'),
  (2, 1, 'Module 1: Foundations',      'Setting Up Spring Data JPA & MySQL',           'Configure DataSource via environment variables.',       2, 18, FALSE, 'PUBLISHED'),
  (3, 1, 'Module 2: REST APIs',        'Building RESTful Course Controllers',          'CRUD endpoints, validation, and exception handling.',   3, 24, FALSE, 'PUBLISHED'),
  (4, 2, 'Module 1: Component Design', 'Thinking in Reusable Components',              'Design CourseCard, StatCard, and ModalDialog.',         1, 16, TRUE,  'PUBLISHED'),
  (5, 2, 'Module 1: Component Design', 'Routing & Role Guards with React Router',      'Protect Student, Instructor, and Admin dashboards.',    2, 20, FALSE, 'PUBLISHED'),
  (6, 2, 'Module 2: Data & Forms',     'Axios Service Layers & Mock Toggles',          'Switch smoothly between mock data and Spring Boot.',    3, 14, FALSE, 'PUBLISHED'),
  (7, 3, 'Module 1: Data Wrangling',   'Exploratory Data Analysis Workflow',           'Inspect schemas, missing values, and outliers.',        1, 22, TRUE,  'PUBLISHED')
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO materials (id, lesson_id, course_id, title, material_type, content_text, resource_name, duration_minutes, display_order) VALUES
  (1, 1, 1, 'Microservices Architecture Video', 'VIDEO',   'Video walkthrough of database-per-service patterns.',  'architecture-diagram.pdf', 12, 1),
  (2, 2, 1, 'JPA & MySQL Configuration Guide',  'READING', 'Use env vars like DB_HOST, DB_NAME, DB_PASSWORD.',   'jpa-config-guide.md',      18, 1),
  (3, 3, 1, 'REST Controller Cheat Sheet',      'PDF',     'Summary of HTTP verbs, status codes, and DTOs.',     'controller-cheatsheet.pdf', 10, 1),
  (4, 4, 2, 'Component Patterns Deck',          'SLIDES',  'Reusable component composition patterns in React.',  'component-patterns.pdf',   16, 1),
  (5, 5, 2, 'React Router Handbook',            'READING', 'Role-based ProtectedRoute implementation details.',  'router-handbook.md',       20, 1),
  (6, 6, 2, 'Axios Service Template',           'PDF',     'Interceptor setup for JWT and error normalization.', 'axios-template.pdf',       14, 1),
  (7, 7, 3, 'EDA Checklist Video',              'VIDEO',   'Repeatable workflow for exploratory data analysis.', 'eda-checklist.pdf',        22, 1)
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- -----------------------------------------------------------------------------
-- 5. EnrollmentService (lms_enrollment_db)
-- -----------------------------------------------------------------------------
USE lms_enrollment_db;

INSERT INTO enrollments (id, user_id, course_id, status, payment_method, amount_paid, enrolled_at, completed_at, last_accessed_at) VALUES
  (1, 1, 2, 'COMPLETED', 'FREE', 0.00, '2026-11-10 09:00:00', '2026-12-20 12:00:00', '2026-12-20 12:00:00'),
  (2, 1, 1, 'ACTIVE',    'FREE', 0.00, '2026-11-28 14:30:00', NULL,                  '2026-12-26 18:15:00'),
  (3, 1, 3, 'ACTIVE',    'FREE', 0.00, '2026-12-12 10:00:00', NULL,                  '2026-12-24 16:40:00'),
  (4, 2, 3, 'COMPLETED', 'FREE', 0.00, '2026-11-15 11:20:00', '2026-12-18 15:00:00', '2026-12-18 15:00:00')
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO progress (enrollment_id, user_id, course_id, lesson_id, is_completed, time_spent_seconds, completed_at) VALUES
  (1, 1, 2, 4, TRUE, 960,  '2026-11-12 10:00:00'),
  (1, 1, 2, 5, TRUE, 1200, '2026-12-01 11:30:00'),
  (1, 1, 2, 6, TRUE, 840,  '2026-12-20 11:55:00'),
  (2, 1, 1, 1, TRUE, 720,  '2026-12-02 09:15:00'),
  (2, 1, 1, 2, TRUE, 1080, '2026-12-14 17:45:00'),
  (2, 1, 1, 3, FALSE, 300, NULL),
  (3, 1, 3, 7, TRUE, 1320, '2026-12-24 16:35:00')
ON DUPLICATE KEY UPDATE is_completed = VALUES(is_completed);

INSERT INTO enrollment_progress_summary (enrollment_id, user_id, course_id, completed_lessons, total_lessons, progress_percent) VALUES
  (1, 1, 2, 3, 3, 100.00),
  (2, 1, 1, 2, 3, 66.67),
  (3, 1, 3, 1, 1, 100.00),
  (4, 2, 3, 1, 1, 100.00)
ON DUPLICATE KEY UPDATE progress_percent = VALUES(progress_percent);

-- -----------------------------------------------------------------------------
-- 6. AssessmentService (lms_assessment_db)
-- -----------------------------------------------------------------------------
USE lms_assessment_db;

INSERT INTO assignments (id, course_id, created_by_user_id, title, instructions, due_date, max_score, status) VALUES
  (1, 1, 3, 'Design a Course REST Controller',
      'Expose GET, POST, PUT, PATCH, and DELETE endpoints for /api/courses with Bean Validation.',
      '2027-01-08 23:59:59', 100, 'PUBLISHED'),
  (2, 2, 3, 'Build a Reusable Dashboard Card System',
      'Create responsive StatCard, CourseCard, and StatusBadge components in React + Bootstrap.',
      '2027-01-05 23:59:59', 100, 'PUBLISHED'),
  (3, 3, 4, 'Exploratory Analysis Report: Student Retention',
      'Summarize completion drivers with at least two visual insights and recommendations.',
      '2027-01-14 23:59:59', 100, 'PUBLISHED')
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO submissions (id, assignment_id, student_id, student_name, submission_url, notes, status, grade, feedback_text, graded_by_user_id, graded_at) VALUES
  (1, 1, 1, 'Aarav Mehta', 'https://github.com/example/lms-course-controller',
      'Implemented layered CRUD endpoints with DTO validation and GlobalExceptionHandler.',
      'GRADED', 92.00, 'Clean architecture and thorough validation! Add pagination next.', 3, '2026-12-22 09:30:00'),
  (2, 2, 1, 'Aarav Mehta', 'https://github.com/example/react-dashboard-cards',
      'Created accessible reusable components with mobile-responsive Bootstrap grid.',
      'GRADED', 96.00, 'Excellent visual polish and clean prop API.', 3, '2026-12-19 14:00:00'),
  (3, 1, 2, 'Maya Patel', 'https://github.com/example/jwt-security-demo',
      'Added controller layer and sample integration tests.',
      'SUBMITTED', NULL, NULL, NULL, NULL)
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO quizzes (id, course_id, created_by_user_id, title, description, time_limit_minutes, pass_score_percent, status) VALUES
  (1, 2, 3, 'React Fundamentals & Routing Check', 'Verify hooks, React Router, and service layer concepts.', 10, 70, 'PUBLISHED'),
  (2, 1, 3, 'Spring Boot REST & JPA Essentials',   'Test Spring controllers, entity mapping, and CORS.',      12, 70, 'PUBLISHED')
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO questions (id, quiz_id, question_text, options_json, correct_option_index, points, display_order, explanation) VALUES
  (1, 1, 'Which React hook synchronizes a component with an external API call?',
      JSON_ARRAY('useEffect', 'useMemo', 'useRef', 'useId'), 0, 1, 1,
      'useEffect is designed for side effects such as fetching data.'),
  (2, 1, 'Which hook reads dynamic URL segments like /courses/:courseId in React Router?',
      JSON_ARRAY('useLocation', 'useParams', 'useNavigate', 'Outlet'), 1, 1, 2,
      'useParams returns an object of key/value pairs from the current URL.'),
  (3, 2, 'Which annotation marks a Spring class as a JSON REST controller?',
      JSON_ARRAY('@Service', '@Repository', '@RestController', '@Entity'), 2, 1, 1,
      '@RestController combines @Controller and @ResponseBody.'),
  (4, 2, 'Which HTTP method is conventionally used to replace/update an existing course?',
      JSON_ARRAY('GET', 'PUT', 'HEAD', 'OPTIONS'), 1, 1, 2,
      'PUT updates an existing resource identified by its URI.')
ON DUPLICATE KEY UPDATE question_text = VALUES(question_text);

INSERT INTO attempts (id, quiz_id, student_id, course_id, answers_json, correct_count, total_questions, score_percent, passed, started_at, submitted_at) VALUES
  (1, 1, 1, 2, JSON_ARRAY(0, 1), 2, 2, 100.00, TRUE,  '2026-12-19 11:20:00', '2026-12-19 11:26:00'),
  (2, 2, 1, 1, JSON_ARRAY(2, 0), 1, 2, 50.00,  FALSE, '2026-12-22 15:00:00', '2026-12-22 15:08:00')
ON DUPLICATE KEY UPDATE score_percent = VALUES(score_percent);

-- -----------------------------------------------------------------------------
-- 7. CertificateService (lms_certificate_db)
-- -----------------------------------------------------------------------------
USE lms_certificate_db;

INSERT INTO certificates (id, certificate_code, user_id, recipient_name, course_id, course_title, instructor_name, grade_label, final_score_percent, status, issued_at) VALUES
  (1, 'LS-2026-REACT-9042', 1, 'Aarav Mehta', 2, 'Modern React JS & Frontend Architecture', 'Dr. Priya Nair',   'With Distinction (98%)', 98.00, 'VERIFIED', '2026-12-20'),
  (2, 'LS-2026-DATA-7715',  2, 'Maya Patel',  3, 'Data Science & Python Analytics',         'Prof. Daniel Kim', 'Honors (93%)',           93.00, 'VERIFIED', '2026-12-18')
ON DUPLICATE KEY UPDATE status = VALUES(status);

-- -----------------------------------------------------------------------------
-- 8. NotificationService (lms_notification_db)
-- -----------------------------------------------------------------------------
USE lms_notification_db;

INSERT INTO notification_templates (template_code, channel, subject_template, body_template, is_active) VALUES
  ('ENROLLMENT_CONFIRMED', 'EMAIL',  'Enrolled in {{courseTitle}}',             'Hi {{userName}}, your enrollment in {{courseTitle}} is confirmed.', TRUE),
  ('ASSIGNMENT_GRADED',    'IN_APP', 'Assignment Graded: {{assignmentTitle}}',  'You received {{grade}}/{{maxScore}} on {{assignmentTitle}}.',      TRUE),
  ('CERTIFICATE_ISSUED',   'EMAIL',  'Your LearnSphere Certificate is Ready!',  'Congrats {{userName}}! Verify your certificate: {{certificateCode}}.', TRUE)
ON DUPLICATE KEY UPDATE body_template = VALUES(body_template);

INSERT INTO notifications (id, recipient_user_id, type, channel, title, message, reference_type, reference_id, status, is_read, sent_at) VALUES
  (1, 1, 'CERTIFICATE', 'IN_APP', 'Certificate Unlocked!',
      'Congratulations! Your certificate LS-2026-REACT-9042 for Modern React JS & Frontend Architecture is verified.',
      'CERTIFICATE', 'LS-2026-REACT-9042', 'SENT', FALSE, '2026-12-20 12:05:00'),
  (2, 1, 'ASSIGNMENT',  'IN_APP', 'Assignment Graded',
      'Your submission for "Design a Course REST Controller" received 92/100 from Dr. Priya Nair.',
      'ASSIGNMENT', '1', 'READ', TRUE, '2026-12-22 09:31:00'),
  (3, 3, 'ASSIGNMENT',  'IN_APP', 'New Submission Received',
      'Maya Patel submitted work for "Design a Course REST Controller".',
      'ASSIGNMENT', '1', 'SENT', FALSE, '2026-12-23 16:41:00'),
  (4, 5, 'SYSTEM',      'IN_APP', 'Course Pending Review',
      'Prof. Daniel Kim submitted "SQL & Relational Database Design" for approval.',
      'COURSE', '4', 'SENT', FALSE, '2026-12-22 11:16:00')
ON DUPLICATE KEY UPDATE title = VALUES(title);
