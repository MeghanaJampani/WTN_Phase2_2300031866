-- =============================================================================
-- NotificationService Database: lms_notification_db
-- Owns: notification_templates, notifications
-- Cross-service logical ref (NO cross-DB FK):
--   recipient_user_id -> lms_user_db.users.id
--   reference_id      -> ID in source service (COURSE, ASSIGNMENT, QUIZ, CERTIFICATE)
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_notification_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_notification_db;

CREATE TABLE IF NOT EXISTS notification_templates (
  id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  template_code    VARCHAR(60)     NOT NULL,
  channel          VARCHAR(20)     NOT NULL,
  subject_template VARCHAR(200)    NOT NULL,
  body_template    TEXT            NOT NULL,
  is_active        BOOLEAN         NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_notification_templates_code (template_code),
  CONSTRAINT chk_templates_channel CHECK (channel IN ('IN_APP', 'EMAIL', 'PUSH'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notifications (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  recipient_user_id BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  type              VARCHAR(30)     NOT NULL,
  channel           VARCHAR(20)     NOT NULL DEFAULT 'IN_APP',
  title             VARCHAR(200)    NOT NULL,
  message           TEXT            NOT NULL,
  reference_type    VARCHAR(40)     NULL COMMENT 'e.g. COURSE, ENROLLMENT, ASSIGNMENT, QUIZ, CERTIFICATE',
  reference_id      VARCHAR(64)     NULL,
  status            VARCHAR(20)     NOT NULL DEFAULT 'SENT',
  is_read           BOOLEAN         NOT NULL DEFAULT FALSE,
  read_at           TIMESTAMP       NULL,
  sent_at           TIMESTAMP       NULL,
  created_at        TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_notifications_recipient_read (recipient_user_id, is_read, created_at),
  KEY idx_notifications_type (type),
  KEY idx_notifications_status (status),
  CONSTRAINT chk_notifications_type CHECK (type IN ('ENROLLMENT', 'ASSIGNMENT', 'QUIZ', 'CERTIFICATE', 'FEEDBACK', 'SYSTEM')),
  CONSTRAINT chk_notifications_channel CHECK (channel IN ('IN_APP', 'EMAIL', 'PUSH')),
  CONSTRAINT chk_notifications_status CHECK (status IN ('PENDING', 'SENT', 'FAILED', 'READ'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
