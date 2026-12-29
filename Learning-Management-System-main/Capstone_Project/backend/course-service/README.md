# LearnSphere LMS — Course Service (Spring Boot)

Java 21 Spring Boot REST API service for managing courses in the Online Learning Management System.

## Tech Stack
- Java 21
- Spring Boot (Web MVC, Spring Data JPA, Hibernate, Bean Validation)
- Maven (`./mvnw` / `mvnw.cmd`)
- MySQL 8+

## Package Structure

```text
src/main/java/com/lms/course/
├── CourseServiceApplication.java
├── config/
│   └── CorsConfig.java               # Configurable CORS (default: http://localhost:5173)
├── controller/
│   └── CourseController.java         # REST CRUD + search + stats endpoints
├── dto/
│   ├── CourseMapper.java             # Entity <-> DTO mapper
│   ├── CourseRequest.java            # Validated create/update payload
│   ├── CourseResponse.java           # API response payload
│   ├── CourseStatsResponse.java      # Summary statistics response
│   └── CourseStatusRequest.java      # PATCH status request
├── entity/
│   ├── Course.java                   # JPA entity mapped to `courses` table
│   ├── CourseLevel.java              # BEGINNER | INTERMEDIATE | ADVANCED
│   └── CourseStatus.java             # DRAFT | PENDING_REVIEW | PUBLISHED | ARCHIVED
├── exception/
│   ├── BadRequestException.java
│   ├── DuplicateResourceException.java
│   ├── ErrorResponse.java            # Consistent JSON error payload
│   ├── GlobalExceptionHandler.java   # @RestControllerAdvice handler
│   └── ResourceNotFoundException.java
├── repository/
│   └── CourseRepository.java         # JpaRepository + custom search query
└── service/
    └── CourseService.java            # Transactional business logic
```

## 1. Set Up MySQL

Run [`sql/init.sql`](sql/init.sql) in MySQL (Workbench or CLI):

```sql
CREATE DATABASE IF NOT EXISTS lms_course_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'lms_app'@'localhost' IDENTIFIED BY 'ChangeMe123!';
GRANT ALL PRIVILEGES ON lms_course_db.* TO 'lms_app'@'localhost';
FLUSH PRIVILEGES;
```

## 2. Configure Environment Variables

Copy values from [`.env.example`](.env.example) into your shell or IDE Run Configuration.

**Windows PowerShell:**
```powershell
$env:DB_HOST="localhost"
$env:DB_PORT="3306"
$env:DB_NAME="lms_course_db"
$env:DB_USERNAME="lms_app"
$env:DB_PASSWORD="ChangeMe123!"
$env:SERVER_PORT="8082"
```

**macOS / Linux (Bash):**
```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_NAME=lms_course_db
export DB_USERNAME=lms_app
export DB_PASSWORD='ChangeMe123!'
export SERVER_PORT=8082
```

## 3. Run the Service

From `backend/course-service`:

```powershell
# Windows
.\mvnw.cmd spring-boot:run

# macOS / Linux
./mvnw spring-boot:run
```

Run unit tests (works without a live MySQL instance):

```powershell
.\mvnw.cmd test
```

## 4. API Endpoints

Base URL: `http://localhost:8082/api/courses`

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `POST` | `/api/courses` | Create a new course | `201 Created` |
| `GET` | `/api/courses` | List / filter / search courses | `200 OK` |
| `GET` | `/api/courses/stats` | Course statistics summary | `200 OK` |
| `GET` | `/api/courses/{id}` | Get course by ID | `200 OK` |
| `PUT` | `/api/courses/{id}` | Update an existing course | `200 OK` |
| `PATCH` | `/api/courses/{id}/status` | Update course status | `200 OK` |
| `DELETE` | `/api/courses/{id}` | Delete a course | `204 No Content` |

Supported query params on `GET /api/courses`:
`search`, `category`, `level`, `status`, `minPrice`, `maxPrice`, `sortBy` (`id`, `title`, `price`, `rating`, `enrolledCount`, `createdAt`, `updatedAt`), `sortDir` (`asc` or `desc`).

## 5. Testing with Postman

You can import [`postman/LearnSphere-CourseService.postman_collection.json`](postman/LearnSphere-CourseService.postman_collection.json) directly into Postman, or test manually:

1. **Create Course** — `POST http://localhost:8082/api/courses` (`Content-Type: application/json`):
   ```json
   {
     "title": "Spring Boot & Microservices Mastery",
     "description": "Design, build, and deploy production-ready REST APIs with Spring Boot, JPA, and MySQL.",
     "category": "Backend",
     "level": "INTERMEDIATE",
     "price": 49.99,
     "duration": "14 hours",
     "instructorName": "Dr. Priya Nair",
     "status": "PUBLISHED"
   }
   ```
   Expect `201 Created` with the saved course JSON and a `Location` header.

2. **Get All / Filter** — `GET http://localhost:8082/api/courses?search=Spring&level=INTERMEDIATE`

3. **Get By ID** — `GET http://localhost:8082/api/courses/1` (expect `404 Not Found` JSON error for nonexistent ID like `999`).

4. **Update Course** — `PUT http://localhost:8082/api/courses/1` with the full JSON payload.

5. **Patch Status** — `PATCH http://localhost:8082/api/courses/1/status` with `{ "status": "PUBLISHED" }`.

6. **Validation Test** — `POST http://localhost:8082/api/courses` with `{ "title": "Hi", "description": "Short", "price": -5 }` → expect `400 Bad Request` containing a `fieldErrors` map.

7. **Duplicate Title Test** — repeat step 1 → expect `409 Conflict`.

8. **Delete Course** — `DELETE http://localhost:8082/api/courses/1` → expect `204 No Content`.
