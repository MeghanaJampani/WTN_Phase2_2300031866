-- =============================================================================
-- EnrollmentService Database: lms_enrollment_db
-- Owns: enrollments, progress (per-lesson tracking), enrollment_progress_summary
-- Cross-service logical refs (NO cross-DB FKs):
--   user_id   -> lms_user_db.users.id
--   course_id -> lms_course_db.courses.id
--   lesson_id -> lms_content_db.lessons.id
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_enrollment_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_enrollment_db;

CREATE TABLE IF NOT EXISTS enrollments (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id          BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  course_id        BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  status           VARCHAR(20)     NOT NULL DEFAULT 'ACTIVE',
  payment_method   VARCHAR(60)     NOT NULL DEFAULT 'FREE' COMMENT 'Legacy column — all enrollments are FREE',
  amount_paid      DECIMAL(10,2)   NOT NULL DEFAULT 0.00,
  enrolled_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at     TIMESTAMP       NULL,
  last_accessed_at TIMESTAMP       NULL,
  updated_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_enrollments_user_course (user_id, course_id),
  KEY idx_enrollments_user_status (user_id, status),
  KEY idx_enrollments_course_status (course_id, status),
  KEY idx_enrollments_enrolled_at (enrolled_at),
  CONSTRAINT chk_enrollments_status CHECK (status IN ('ACTIVE', 'COMPLETED', 'DROPPED', 'EXPIRED')),
  CONSTRAINT chk_enrollments_amount_paid CHECK (amount_paid >= 0.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS progress (
  id                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  enrollment_id      BIGINT UNSIGNED NOT NULL,
  user_id            BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  course_id          BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  lesson_id          BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_content_db.lessons.id',
  is_completed       BOOLEAN         NOT NULL DEFAULT FALSE,
  time_spent_seconds INT UNSIGNED    NOT NULL DEFAULT 0,
  completed_at       TIMESTAMP       NULL,
  updated_at         TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_progress_enrollment_lesson (enrollment_id, lesson_id),
  KEY idx_progress_user_course (user_id, course_id),
  KEY idx_progress_lesson_id (lesson_id),
  CONSTRAINT fk_progress_enrollment
    FOREIGN KEY (enrollment_id) REFERENCES enrollments (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS enrollment_progress_summary (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  enrollment_id     BIGINT UNSIGNED NOT NULL,
  user_id           BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  course_id         BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  completed_lessons INT UNSIGNED    NOT NULL DEFAULT 0,
  total_lessons     INT UNSIGNED    NOT NULL DEFAULT 0,
  progress_percent  DECIMAL(5,2)    NOT NULL DEFAULT 0.00,
  updated_at        TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_progress_summary_enrollment (enrollment_id),
  KEY idx_progress_summary_user (user_id),
  KEY idx_progress_summary_course (course_id),
  CONSTRAINT fk_progress_summary_enrollment
    FOREIGN KEY (enrollment_id) REFERENCES enrollments (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_progress_summary_percent CHECK (progress_percent >= 0.00 AND progress_percent <= 100.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
