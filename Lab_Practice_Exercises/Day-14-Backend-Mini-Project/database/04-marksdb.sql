USE marksdb;

CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    score DOUBLE NOT NULL,
    grade VARCHAR(5) NOT NULL,
    semester VARCHAR(20) NOT NULL
);

INSERT INTO marks (student_id, course_id, score, grade, semester)
SELECT 1, 1, 92.0, 'A+', 'SEM-5' WHERE NOT EXISTS (SELECT 1 FROM marks);
INSERT INTO marks (student_id, course_id, score, grade, semester)
SELECT 1, 2, 86.5, 'A', 'SEM-5' WHERE (SELECT COUNT(*) FROM marks) = 1;
INSERT INTO marks (student_id, course_id, score, grade, semester)
SELECT 2, 3, 91.0, 'A+', 'SEM-3' WHERE (SELECT COUNT(*) FROM marks) = 2;
INSERT INTO marks (student_id, course_id, score, grade, semester)
SELECT 3, 1, 88.0, 'A', 'SEM-7' WHERE (SELECT COUNT(*) FROM marks) = 3;
