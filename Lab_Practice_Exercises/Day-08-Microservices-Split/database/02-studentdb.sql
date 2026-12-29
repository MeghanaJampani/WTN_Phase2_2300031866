USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department VARCHAR(80) NOT NULL,
    year INT NOT NULL
);

INSERT IGNORE INTO students (roll_number, name, email, department, year) VALUES
('CS2024001', 'Aarav Sharma', 'aarav.sharma@university.edu', 'Computer Science', 3),
('EC2024002', 'Diya Patel', 'diya.patel@university.edu', 'Electronics', 2),
('IT2024003', 'Ananya Iyer', 'ananya.iyer@university.edu', 'Information Technology', 4);
