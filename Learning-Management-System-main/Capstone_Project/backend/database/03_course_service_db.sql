-- =============================================================================
-- CourseService Database: lms_course_db
-- Owns: courses, course_outcomes, feedback (course reviews & ratings)
-- Aligns directly with backend/course-service entity: com.lms.course.entity.Course
-- Cross-service logical refs:
--   instructor_id / user_id -> lms_user_db.users.id (NO cross-DB FK)
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_course_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_course_db;

CREATE TABLE IF NOT EXISTS courses (
  id              BIGINT        NOT NULL AUTO_INCREMENT,
  title           VARCHAR(150)  NOT NULL,
  description     VARCHAR(2000) NOT NULL,
  category        VARCHAR(60)   NOT NULL DEFAULT 'General',
  level           VARCHAR(20)   NOT NULL DEFAULT 'BEGINNER',
  price           DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  duration        VARCHAR(40)   NOT NULL DEFAULT 'Self-paced',
  instructor_name VARCHAR(120)  NOT NULL DEFAULT 'LearnSphere Faculty',
  instructor_id   VARCHAR(64)   NULL COMMENT 'Logical ref to lms_user_db.users.id (no cross-DB FK)',
  status          VARCHAR(20)   NOT NULL DEFAULT 'DRAFT',
  enrolled_count  INT           NOT NULL DEFAULT 0,
  rating          DECIMAL(3,2)  NOT NULL DEFAULT 0.00,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_courses_title (title),
  KEY idx_courses_category (category),
  KEY idx_courses_status (status),
  KEY idx_courses_level (level),
  KEY idx_courses_instructor_id (instructor_id),
  KEY idx_courses_price (price),
  CONSTRAINT chk_courses_level CHECK (level IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')),
  CONSTRAINT chk_courses_status CHECK (status IN ('DRAFT', 'PENDING_REVIEW', 'PUBLISHED', 'ARCHIVED')),
  CONSTRAINT chk_courses_price CHECK (price >= 0.00),
  CONSTRAINT chk_courses_enrolled_count CHECK (enrolled_count >= 0),
  CONSTRAINT chk_courses_rating CHECK (rating >= 0.00 AND rating <= 5.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS course_outcomes (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  course_id     BIGINT          NOT NULL,
  outcome_text  VARCHAR(255)    NOT NULL,
  display_order INT UNSIGNED    NOT NULL DEFAULT 1,

  PRIMARY KEY (id),
  KEY idx_course_outcomes_course (course_id, display_order),
  CONSTRAINT fk_course_outcomes_course
    FOREIGN KEY (course_id) REFERENCES courses (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS feedback (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  course_id  BIGINT          NOT NULL,
  user_id    BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id (no cross-DB FK)',
  user_name  VARCHAR(120)    NOT NULL COMMENT 'Snapshot for fast review display',
  user_role  VARCHAR(30)     NOT NULL DEFAULT 'STUDENT',
  rating     TINYINT UNSIGNED NOT NULL,
  category   VARCHAR(60)     NOT NULL DEFAULT 'Course Content',
  comment    TEXT            NOT NULL,
  is_flagged BOOLEAN         NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_feedback_course_created (course_id, created_at),
  KEY idx_feedback_course_rating (course_id, rating),
  KEY idx_feedback_user_id (user_id),
  CONSTRAINT fk_feedback_course
    FOREIGN KEY (course_id) REFERENCES courses (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_feedback_rating CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
