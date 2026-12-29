-- =============================================================================
-- CertificateService Database: lms_certificate_db
-- Owns: certificates, certificate_verification_logs
-- Cross-service logical refs (NO cross-DB FKs):
--   user_id   -> lms_user_db.users.id
--   course_id -> lms_course_db.courses.id
-- Note: recipient_name, course_title, and instructor_name are immutable
--       snapshots captured at issuance time for legal/audit integrity.
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_certificate_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_certificate_db;

CREATE TABLE IF NOT EXISTS certificates (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  certificate_code    VARCHAR(50)     NOT NULL COMMENT 'Public verification code, e.g. LS-2026-REACT-9042',
  user_id             BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_user_db.users.id',
  recipient_name      VARCHAR(120)    NOT NULL,
  course_id           BIGINT          NOT NULL COMMENT 'Logical ref to lms_course_db.courses.id',
  course_title        VARCHAR(150)    NOT NULL,
  instructor_name     VARCHAR(120)    NOT NULL,
  grade_label         VARCHAR(60)     NOT NULL DEFAULT 'Completed (100%)',
  final_score_percent DECIMAL(5,2)    NULL,
  status              VARCHAR(20)     NOT NULL DEFAULT 'VERIFIED',
  issued_at           DATE            NOT NULL,
  revoked_at          TIMESTAMP       NULL,
  revocation_reason   VARCHAR(255)    NULL,
  created_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_certificates_code (certificate_code),
  UNIQUE KEY uq_certificates_user_course (user_id, course_id),
  KEY idx_certificates_course_id (course_id),
  KEY idx_certificates_status (status),
  CONSTRAINT chk_certificates_status CHECK (status IN ('VERIFIED', 'REVOKED')),
  CONSTRAINT chk_certificates_score CHECK (final_score_percent IS NULL OR (final_score_percent >= 0.00 AND final_score_percent <= 100.00))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS certificate_verification_logs (
  id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  certificate_id BIGINT UNSIGNED NULL COMMENT 'NULL if queried code did not match a certificate',
  queried_code   VARCHAR(50)     NOT NULL,
  ip_address     VARCHAR(45)     NULL,
  verified_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_cert_verify_code (queried_code),
  KEY idx_cert_verify_cert_id (certificate_id),
  CONSTRAINT fk_cert_verify_certificate
    FOREIGN KEY (certificate_id) REFERENCES certificates (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
