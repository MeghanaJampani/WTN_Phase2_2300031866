USE coursedb;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    title VARCHAR(120) NOT NULL,
    credits INT NOT NULL,
    instructor VARCHAR(80)
);

INSERT IGNORE INTO courses (course_code, title, credits, instructor) VALUES
('CS301', 'Spring Boot Microservices', 4, 'Prof. Arjun Kumar'),
('CS302', 'Database Systems', 3, 'Prof. Meena Iyer'),
('EC301', 'Digital Signal Processing', 4, 'Prof. Sanjay Das');
