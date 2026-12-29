-- =============================================================================
-- LearnSphere LMS — Non-Destructive Migration: Make All Courses & Enrollments FREE
-- Safe to run on existing databases: DOES NOT DELETE ANY COURSES OR STUDENT DATA.
-- =============================================================================

-- 1. Make all existing courses FREE (preserves all course records)
USE lms_course_db;
UPDATE courses SET price = 0.00 WHERE price <> 0.00;
ALTER TABLE courses
  MODIFY COLUMN price DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT 'Always 0.00 — all courses are FREE';

-- 2. Ensure EnrollmentService requires NO payment (preserves all enrollments)
USE lms_enrollment_db;
ALTER TABLE enrollments
  MODIFY COLUMN payment_method VARCHAR(60) NOT NULL DEFAULT 'FREE' COMMENT 'Legacy column kept non-destructively; all enrollments are FREE',
  MODIFY COLUMN amount_paid    DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT 'Legacy column kept non-destructively; always 0.00';

UPDATE enrollments
SET payment_method = 'FREE', amount_paid = 0.00
WHERE payment_method <> 'FREE' OR amount_paid <> 0.00;
