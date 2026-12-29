-- Exercise 3: Verified SQL Queries for Student Management System (MySQL 8+)

CREATE DATABASE IF NOT EXISTS sms_eval_db;
USE sms_eval_db;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department VARCHAR(80) NOT NULL,
    year INT NOT NULL,
    gpa DECIMAL(4,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    title VARCHAR(120) NOT NULL,
    credits INT NOT NULL
);

CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    score DECIMAL(5,2) NOT NULL,
    semester VARCHAR(20) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- 1. Top 3 students by GPA
SELECT roll_number, name, department, gpa
FROM students
ORDER BY gpa DESC
LIMIT 3;

-- 2. Average GPA and student count per department
SELECT department, COUNT(*) AS student_count, ROUND(AVG(gpa), 2) AS avg_gpa
FROM students
GROUP BY department
ORDER BY avg_gpa DESC;

-- 3. Student transcript JOIN query
SELECT s.roll_number, s.name, c.course_code, c.title, m.score, m.semester
FROM marks m
INNER JOIN students s ON s.id = m.student_id
INNER JOIN courses c ON c.id = m.course_id
ORDER BY s.roll_number, c.course_code;

-- 4. Students scoring above overall average (subquery)
SELECT s.name, m.score
FROM students s
JOIN marks m ON m.student_id = s.id
WHERE m.score > (SELECT AVG(score) FROM marks);

-- 5. Performance index on frequently filtered column
CREATE INDEX idx_students_department ON students(department);
