-- Run this script once in MySQL as root/admin to set up the LMS Course Service database

CREATE DATABASE IF NOT EXISTS lms_course_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Replace 'ChangeMe123!' with your own strong password and export it as DB_PASSWORD
CREATE USER IF NOT EXISTS 'lms_app'@'localhost' IDENTIFIED BY 'ChangeMe123!';
GRANT ALL PRIVILEGES ON lms_course_db.* TO 'lms_app'@'localhost';
FLUSH PRIVILEGES;
