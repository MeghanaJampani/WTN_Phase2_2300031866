-- =============================================================================
-- AssessmentService Database: lms_assessment_db
-- Owns: assignments, submissions, quizzes, questions, attempts
-- Cross-service logical refs (NO cross-DB FKs):
--   course_id          -> lms_course_db.courses.id
--   created_by_user_id -> lms_user_db.users.id
--   student_id         -> lms_user_db.users.id
--   graded_by_user_id  -> lms_user_db.users.id
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_assessment_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_assessment_db;

CREATE TABLE IF NOT EXISTS assignments (
  id                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  course_id          BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  created_by_user_id BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  title              VARCHAR(200)    NOT NULL,
  instructions       TEXT            NOT NULL,
  due_date           DATETIME        NOT NULL,
  max_score          INT UNSIGNED    NOT NULL DEFAULT 100,
  status             VARCHAR(20)     NOT NULL DEFAULT 'PUBLISHED',
  created_at         TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_assignments_course_due (course_id, due_date),
  KEY idx_assignments_status (status),
  CONSTRAINT chk_assignments_max_score CHECK (max_score > 0 AND max_score <= 1000),
  CONSTRAINT chk_assignments_status CHECK (status IN ('DRAFT', 'PUBLISHED', 'CLOSED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS submissions (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  assignment_id     BIGINT UNSIGNED NOT NULL,
  student_id        BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  student_name      VARCHAR(120)    NOT NULL COMMENT 'Snapshot for instructor grading UI',
  submission_url    VARCHAR(600)    NULL,
  notes             TEXT            NULL,
  attachment_name   VARCHAR(255)    NULL,
  status            VARCHAR(20)     NOT NULL DEFAULT 'SUBMITTED',
  grade             DECIMAL(6,2)    NULL,
  feedback_text     TEXT            NULL,
  graded_by_user_id BIGINT UNSIGNED NULL COMMENT 'Logical ref to lms_user_db.users.id',
  submitted_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  graded_at         TIMESTAMP       NULL,

  PRIMARY KEY (id),
  UNIQUE KEY uq_submissions_assignment_student (assignment_id, student_id),
  KEY idx_submissions_student_status (student_id, status),
  KEY idx_submissions_status (status),
  CONSTRAINT fk_submissions_assignment
    FOREIGN KEY (assignment_id) REFERENCES assignments (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_submissions_status CHECK (status IN ('SUBMITTED', 'RESUBMITTED', 'LATE', 'GRADED')),
  CONSTRAINT chk_submissions_grade CHECK (grade IS NULL OR grade >= 0.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quizzes (
  id                 BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
  course_id          BIGINT           NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  created_by_user_id BIGINT UNSIGNED  NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  title              VARCHAR(200)     NOT NULL,
  description        VARCHAR(1000)    NULL,
  time_limit_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 15,
  pass_score_percent TINYINT UNSIGNED  NOT NULL DEFAULT 70,
  status             VARCHAR(20)      NOT NULL DEFAULT 'PUBLISHED',
  created_at         TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_quizzes_course_status (course_id, status),
  CONSTRAINT chk_quizzes_time_limit CHECK (time_limit_minutes BETWEEN 1 AND 300),
  CONSTRAINT chk_quizzes_pass_score CHECK (pass_score_percent BETWEEN 1 AND 100),
  CONSTRAINT chk_quizzes_status CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS questions (
  id                   BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
  quiz_id              BIGINT UNSIGNED  NOT NULL,
  question_text        TEXT             NOT NULL,
  options_json         JSON             NOT NULL COMMENT 'JSON array of answer choices, e.g. ["A","B","C","D"]',
  correct_option_index TINYINT UNSIGNED NOT NULL,
  points               SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  display_order        INT UNSIGNED     NOT NULL DEFAULT 1,
  explanation          TEXT             NULL,

  PRIMARY KEY (id),
  KEY idx_questions_quiz_order (quiz_id, display_order),
  CONSTRAINT fk_questions_quiz
    FOREIGN KEY (quiz_id) REFERENCES quizzes (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_questions_correct_idx CHECK (correct_option_index BETWEEN 0 AND 10),
  CONSTRAINT chk_questions_points CHECK (points > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS attempts (
  id              BIGINT UNSIGNED   NOT NULL AUTO_INCREMENT,
  quiz_id         BIGINT UNSIGNED   NOT NULL,
  student_id      BIGINT UNSIGNED   NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  course_id       BIGINT            NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  answers_json    JSON              NOT NULL COMMENT 'JSON array of selected option indexes',
  correct_count   SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  total_questions SMALLINT UNSIGNED NOT NULL,
  score_percent   DECIMAL(5,2)      NOT NULL,
  passed          BOOLEAN           NOT NULL DEFAULT FALSE,
  started_at      TIMESTAMP         NULL,
  submitted_at    TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_attempts_quiz_student (quiz_id, student_id),
  KEY idx_attempts_student_course (student_id, course_id),
  KEY idx_attempts_submitted_at (submitted_at),
  CONSTRAINT fk_attempts_quiz
    FOREIGN KEY (quiz_id) REFERENCES quizzes (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_attempts_total_questions CHECK (total_questions > 0),
  CONSTRAINT chk_attempts_correct_count CHECK (correct_count <= total_questions),
  CONSTRAINT chk_attempts_score_percent CHECK (score_percent >= 0.00 AND score_percent <= 100.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
