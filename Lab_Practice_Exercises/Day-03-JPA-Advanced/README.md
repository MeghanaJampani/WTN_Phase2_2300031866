# Day 03 - Advanced Spring Data JPA

## Objective

Demonstrate JPA entity relationships (`@OneToMany`, `@ManyToOne`, `@OneToOne`, `@ManyToMany`), DTO projection, custom JPQL queries with `JOIN FETCH`, native SQL queries, `@Modifying` bulk updates, and pagination & sorting using the Student Management System domain.

## Entity Relationships

- `Department` 1 — * `Student` (`@OneToMany` / `@ManyToOne`)
- `Student` 1 — 1 `StudentProfile` (`@OneToOne` with `orphanRemoval = true`)
- `Student` * — * `Course` (`@ManyToMany` with join table `student_courses`)

## Key Endpoints

Base URL: `http://localhost:8083`

| Method | Endpoint | Feature |
|--------|----------|---------|
| `GET` | `/api/departments` | List all departments |
| `GET` | `/api/courses` | List all courses |
| `GET` | `/api/students?page=0&size=2&sortBy=gpa&direction=desc` | Pagination & sorting |
| `GET` | `/api/students?departmentCode=CSE` | Filtered pagination |
| `GET` | `/api/students/{id}` | Detailed student with profile & courses (`JOIN FETCH`) |
| `POST` | `/api/students` | Create student with department & profile |
| `POST` | `/api/students/{studentId}/courses/{courseId}` | Enroll student in a course |
| `GET` | `/api/students/stats/departments` | JPQL constructor projection stats |
| `GET` | `/api/students/top/3` | Native SQL top-N GPA query |
| `PUT` | `/api/students/department/CSE/gpa-bonus?bonus=0.2` | `@Modifying` bulk update |

## Database Configuration

Set MySQL credentials via environment variables (no secrets hardcoded):

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

## Run & Test

```powershell
mvn test
mvn spring-boot:run
```

## Screenshots

Save real execution screenshots (generated tables, join table rows, paginated API output, stats query) in the `screenshots/` folder.
