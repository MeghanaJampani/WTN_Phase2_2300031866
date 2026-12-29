# Day 07 - Monolith Architecture

## Aim
Build a single Spring Boot monolithic Student Management application with four integrated modules and compare monolithic vs. microservices architecture.

## Objectives
- Implement Student, Course, Marks, and Department modules inside one Maven project.
- Provide CRUD REST APIs for all four modules with validation and error handling.
- Model inter-module dependencies using JPA relationships.
- Document the system architecture and compare Monolithic vs Microservices architectures.

## Technologies Used
Java 17, Spring Boot 4.2.1, Spring Web MVC, Spring Data JPA, Jakarta Validation, MySQL, Maven, JUnit 5, Mockito, Postman.

## Exercises Implemented
- **Exercise 1:** Single Maven project containing `department`, `course`, `student`, and `marks` modules with full CRUD APIs.
- **Exercise 2:** Explicit JPA relationships linking Students → Departments, Students ↔ Courses, and Marks → Students & Courses.
- **Exercise 3:** Mermaid architecture diagram saved in [ARCHITECTURE.md](ARCHITECTURE.md).
- **Exercise 4:** Comparison across Deployment, Scalability, Maintenance, Fault Isolation, and Communication in [ARCHITECTURE.md](ARCHITECTURE.md).

## Project Structure
```text
Day-07-Monolith-Architecture/
├── student-management-monolith/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/wipro/talentnext/monolith/
│       │   ├── StudentMonolithApplication.java
│       │   ├── config/DataInitializer.java
│       │   ├── course/
│       │   ├── department/
│       │   ├── exception/
│       │   ├── marks/
│       │   └── student/
│       ├── main/resources/application.properties
│       └── test/java/com/wipro/talentnext/monolith/MonolithServiceTest.java
├── ARCHITECTURE.md
├── screenshots/
└── README.md
```

## How to Run
```powershell
cd student-management-monolith
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"

# Run unit tests (does not require MySQL)
mvn test

# Start application (requires MySQL running)
mvn spring-boot:run
```

## API Endpoints (Base URL: `http://localhost:8087`)
- **Departments:** `GET/POST /api/departments`, `GET/PUT/DELETE /api/departments/{id}`
- **Courses:** `GET/POST /api/courses`, `GET/PUT/DELETE /api/courses/{id}`
- **Students:** `GET/POST /api/students`, `GET/PUT/DELETE /api/students/{id}`, `GET /api/students/department/{departmentId}`, `POST /api/students/{studentId}/courses/{courseId}`
- **Marks:** `GET/POST /api/marks`, `GET/PUT/DELETE /api/marks/{id}`, `GET /api/marks/student/{studentId}`, `GET /api/marks/course/{courseId}`

## Expected Output
- Application starts on port `8087` and seeds sample Departments (`CSE`, `ECE`, `IT`), Courses (`CS301`, `CS302`, `EC301`), Students, and Marks.
- Posting marks (e.g., `score: 94.0`) automatically computes `grade: "A+"`.

## Result
Successfully implemented the four-module monolithic Spring Boot application, documented module dependencies and architecture comparison, and verified unit tests.
