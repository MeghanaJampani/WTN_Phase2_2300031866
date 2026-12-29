-- =============================================================================
-- UserService Database: lms_user_db
-- Owns: users (profiles), user_preferences
-- Cross-service logical ref: auth_user_id -> lms_auth_db.auth_users.id (NO FK)
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_user_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE lms_user_db;

CREATE TABLE IF NOT EXISTS users (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  auth_user_id BIGINT UNSIGNED NOT NULL COMMENT 'Logical ref to lms_auth_db.auth_users.id (no cross-DB FK)',
  email        VARCHAR(190)    NOT NULL,
  full_name    VARCHAR(120)    NOT NULL,
  role_name    VARCHAR(30)     NOT NULL DEFAULT 'STUDENT' COMMENT 'Denormalized display copy synced from AuthService events',
  status       VARCHAR(20)     NOT NULL DEFAULT 'ACTIVE',
  title        VARCHAR(120)    NULL,
  bio          TEXT            NULL,
  avatar_url   VARCHAR(500)    NULL,
  phone        VARCHAR(30)     NULL,
  joined_at    DATE            NOT NULL DEFAULT (CURRENT_DATE),
  created_at   TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_users_auth_user_id (auth_user_id),
  UNIQUE KEY uq_users_email (email),
  KEY idx_users_role_status (role_name, status),
  KEY idx_users_full_name (full_name),
  CONSTRAINT chk_users_role_name CHECK (role_name IN ('STUDENT', 'INSTRUCTOR', 'ADMIN')),
  CONSTRAINT chk_users_status CHECK (status IN ('ACTIVE', 'SUSPENDED', 'INACTIVE'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_preferences (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id             BIGINT UNSIGNED NOT NULL,
  language            VARCHAR(10)     NOT NULL DEFAULT 'en',
  timezone            VARCHAR(50)     NOT NULL DEFAULT 'UTC',
  email_notifications BOOLEAN         NOT NULL DEFAULT TRUE,
  push_notifications  BOOLEAN         NOT NULL DEFAULT TRUE,
  updated_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_user_preferences_user_id (user_id),
  CONSTRAINT fk_user_preferences_user
    FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
