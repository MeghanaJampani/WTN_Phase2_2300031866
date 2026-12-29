# Day 02 - Spring Data JPA & MySQL (Student Management System)

## Objective

Persist Student entities in MySQL using Spring Data JPA, Hibernate ORM, lifecycle callbacks (`@PrePersist`, `@PreUpdate`), and derived query methods.

## Database Setup

1. Start your local MySQL 8 server.
2. Create credentials via environment variables (no secrets are stored in code):

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

The JDBC URL uses `createDatabaseIfNotExist=true` so `student_mgmt_day02` is created automatically on startup. On the first run, `DataInitializer` seeds 5 sample student records.

## Derived Query Methods Demonstrated

In `StudentRepository`:
- `findByEmail(String email)`
- `findByRollNumber(String rollNumber)`
- `findByDepartmentIgnoreCase(String department)`
- `findByGpaGreaterThanEqualOrderByGpaDesc(Double minGpa)`
- `findByNameContainingIgnoreCase(String keyword)`
- `existsByEmail(String email)`
- `existsByRollNumber(String rollNumber)`

## API Endpoints

Base URL: `http://localhost:8082`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/students` | List all students |
| `GET` | `/api/students/{id}` | Find student by ID |
| `GET` | `/api/students/roll/{rollNumber}` | Find student by roll number |
| `GET` | `/api/students/department/{department}` | Filter by department (case-insensitive) |
| `GET` | `/api/students/search?name=aar` | Search by partial name |
| `GET` | `/api/students/top?minGpa=8.5` | Students with GPA >= `minGpa` |
| `POST` | `/api/students` | Create a new student (`409` on duplicate email/roll number) |
| `PUT` | `/api/students/{id}` | Update a student |
| `DELETE` | `/api/students/{id}` | Delete a student |

## Run & Test

```powershell
# Run unit tests (Mockito - does not require MySQL)
mvn test

# Run the Spring Boot application (requires MySQL running)
mvn spring-boot:run
```

## Sample Postman Payload (`POST /api/students`)

```json
{
  "rollNumber": "CS2024010",
  "name": "Meera Joshi",
  "email": "meera.joshi@university.edu",
  "department": "Computer Science",
  "year": 2,
  "gpa": 8.8
}
```

## Screenshots

Save real execution screenshots (MySQL table rows, Postman responses, `mvn test` output) in the `screenshots/` folder.
