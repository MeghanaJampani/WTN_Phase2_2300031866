-- =============================================================================
-- ContentService Database: lms_content_db
-- Owns: lessons, materials
-- Cross-service logical ref (NO cross-DB FK):
--   course_id -> lms_course_db.courses.id
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_content_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_content_db;

CREATE TABLE IF NOT EXISTS lessons (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  course_id        BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  module_title     VARCHAR(150)    NOT NULL,
  title            VARCHAR(200)    NOT NULL,
  description      TEXT            NULL,
  display_order    INT UNSIGNED    NOT NULL,
  duration_minutes INT UNSIGNED    NOT NULL DEFAULT 0,
  is_preview       BOOLEAN         NOT NULL DEFAULT FALSE,
  status           VARCHAR(20)     NOT NULL DEFAULT 'PUBLISHED',
  created_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_lessons_course_order (course_id, display_order),
  KEY idx_lessons_course_status (course_id, status),
  CONSTRAINT chk_lessons_status CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS materials (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  lesson_id        BIGINT UNSIGNED NOT NULL,
  course_id        BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  title            VARCHAR(200)    NOT NULL,
  material_type    VARCHAR(20)     NOT NULL,
  content_text     MEDIUMTEXT      NULL,
  resource_url     VARCHAR(600)    NULL,
  resource_name    VARCHAR(255)    NULL,
  file_size_bytes  BIGINT UNSIGNED NULL,
  duration_minutes INT UNSIGNED    NOT NULL DEFAULT 0,
  display_order    INT UNSIGNED    NOT NULL DEFAULT 1,
  created_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_materials_lesson_order (lesson_id, display_order),
  KEY idx_materials_course_id (course_id),
  KEY idx_materials_type (material_type),
  CONSTRAINT fk_materials_lesson
    FOREIGN KEY (lesson_id) REFERENCES lessons (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_materials_type CHECK (material_type IN ('VIDEO', 'READING', 'SLIDES', 'PDF', 'LINK'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
