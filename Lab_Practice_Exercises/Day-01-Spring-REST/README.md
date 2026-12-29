# Day 01 - Spring Boot REST API (Student Management System)

## Objective

Build a beginner-friendly, working RESTful CRUD API for managing students using Spring Boot MVC (`@RestController`, layered architecture, HTTP status codes, and an in-memory data store seeded with sample records).

## Project Structure

```text
Day-01-Spring-REST/
├── pom.xml
├── screenshots/
├── src/main/java/com/wipro/talentnext/studentrest/
│   ├── StudentRestApplication.java
│   ├── controller/StudentController.java
│   ├── model/Student.java
│   ├── repository/InMemoryStudentRepository.java
│   └── service/StudentService.java
├── src/main/resources/application.properties
└── src/test/java/com/wipro/talentnext/studentrest/controller/StudentControllerTest.java
```

## API Endpoints

Base URL: `http://localhost:8081`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/students` | List all students (optional `?department=...` filter) |
| `GET` | `/api/students/{id}` | Fetch a student by ID |
| `POST` | `/api/students` | Create a new student (`201 Created` + `Location` header) |
| `PUT` | `/api/students/{id}` | Replace an existing student record |
| `PATCH` | `/api/students/{id}` | Partially update selected fields |
| `DELETE` | `/api/students/{id}` | Delete a student (`204 No Content`) |

## Prerequisites

- Java 17 or higher
- Maven 3.8+

## Run the Application

```powershell
mvn spring-boot:run
```

## Run Automated Tests

```powershell
mvn test
```

## Testing with Postman / curl

### List all students
```powershell
curl http://localhost:8081/api/students
```

### Filter by department
```powershell
curl "http://localhost:8081/api/students?department=Computer%20Science"
```

### Create a student
```powershell
curl -X POST http://localhost:8081/api/students `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"Sneha Nair\",\"email\":\"sneha.nair@university.edu\",\"department\":\"Data Science\",\"year\":2,\"gpa\":9.0}"
```

### Update a student
```powershell
curl -X PUT http://localhost:8081/api/students/6 `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"Sneha Nair\",\"email\":\"sneha.updated@university.edu\",\"department\":\"AI & ML\",\"year\":3,\"gpa\":9.2}"
```

### Partially update GPA
```powershell
curl -X PATCH http://localhost:8081/api/students/6 `
  -H "Content-Type: application/json" `
  -d "{\"gpa\":9.5}"
```

### Delete a student
```powershell
curl -X DELETE http://localhost:8081/api/students/6
```

## Screenshots

Save real execution screenshots (console startup, Postman requests/responses, test results) in the `screenshots/` folder.
