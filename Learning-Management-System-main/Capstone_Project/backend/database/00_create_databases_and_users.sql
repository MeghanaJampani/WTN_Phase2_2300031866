-- =============================================================================
-- LearnSphere LMS — Step 0: Create All 8 Microservice Databases & Service Users
-- Target Engine: MySQL 8.0+
-- IMPORTANT: Each microservice owns ONLY its own database (least privilege).
-- Do NOT grant cross-database privileges or create cross-database foreign keys.
-- =============================================================================

CREATE DATABASE IF NOT EXISTS lms_auth_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_user_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_course_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_enrollment_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_content_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_assessment_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_certificate_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS lms_notification_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Optional: Least-privilege MySQL user per microservice
-- Replace placeholder passwords before running in any real environment.
-- -----------------------------------------------------------------------------
CREATE USER IF NOT EXISTS 'lms_auth_app'@'localhost'         IDENTIFIED BY 'ChangeMe_Auth_2026!';
CREATE USER IF NOT EXISTS 'lms_user_app'@'localhost'         IDENTIFIED BY 'ChangeMe_User_2026!';
CREATE USER IF NOT EXISTS 'lms_app'@'localhost'              IDENTIFIED BY 'ChangeMe_Course_2026!';
CREATE USER IF NOT EXISTS 'lms_enrollment_app'@'localhost'   IDENTIFIED BY 'ChangeMe_Enroll_2026!';
CREATE USER IF NOT EXISTS 'lms_content_app'@'localhost'      IDENTIFIED BY 'ChangeMe_Content_2026!';
CREATE USER IF NOT EXISTS 'lms_assessment_app'@'localhost'   IDENTIFIED BY 'ChangeMe_Assess_2026!';
CREATE USER IF NOT EXISTS 'lms_certificate_app'@'localhost'  IDENTIFIED BY 'ChangeMe_Cert_2026!';
CREATE USER IF NOT EXISTS 'lms_notification_app'@'localhost' IDENTIFIED BY 'ChangeMe_Notify_2026!';

GRANT ALL PRIVILEGES ON lms_auth_db.*         TO 'lms_auth_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_user_db.*         TO 'lms_user_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_course_db.*       TO 'lms_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_enrollment_db.*   TO 'lms_enrollment_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_content_db.*      TO 'lms_content_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_assessment_db.*   TO 'lms_assessment_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_certificate_db.*  TO 'lms_certificate_app'@'localhost';
GRANT ALL PRIVILEGES ON lms_notification_db.* TO 'lms_notification_app'@'localhost';

FLUSH PRIVILEGES;
