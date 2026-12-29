# Day 06 - OpenAPI 3 & Swagger UI (Student Management REST API)

## Objective

Build a documented Spring Boot Student Management REST API using **Springdoc OpenAPI 3** (`springdoc-openapi-starter-webmvc-ui:3.3.0`, compatible with **Spring Boot 4.2.1**) and configure interactive **Swagger UI** to execute all CRUD APIs directly from the browser.

## Lab Exercises Covered

- **Exercise 1 – Integrate Springdoc OpenAPI:** Added `org.springdoc:springdoc-openapi-starter-webmvc-ui:3.3.0` and configured custom API metadata (`title`, `version`, `description`, `contact`, `license`, `servers`) in `OpenApiConfig`.
- **Exercise 2 – Document CRUD APIs:** Documented `GET /api/students`, `GET /api/students/{id}`, `POST /api/students`, `PUT /api/students/{id}`, and `DELETE /api/students/{id}`.
- **Exercise 3 – Detailed Specifications:** Added `@Tag`, `@Operation`, `@Parameter`, `@ApiResponses` / `@ApiResponse` (`200`, `201`, `204`, `400`, `404`, `409`), response `Location` header, and `@Schema` definitions on `StudentRequest`, `StudentResponse`, and `ErrorResponse`.
- **Exercise 4 – Configure Swagger UI:** Enabled `try-it-out`, request duration display, search filter, method sorting, and custom OpenAPI/Swagger paths in `application.properties`.

## Project Structure

```text
Day-06-OpenAPI-Swagger/
├── pom.xml
├── screenshots/
├── src/main/java/com/wipro/talentnext/openapi/
│   ├── OpenApiSwaggerApplication.java
│   ├── config/OpenApiConfig.java
│   ├── controller/StudentController.java
│   ├── dto/
│   │   ├── ErrorResponse.java
│   │   ├── StudentRequest.java
│   │   └── StudentResponse.java
│   ├── exception/
│   │   ├── DuplicateStudentException.java
│   │   ├── GlobalExceptionHandler.java
│   │   └── StudentNotFoundException.java
│   ├── repository/InMemoryStudentRepository.java
│   └── service/StudentService.java
├── src/main/resources/application.properties
└── src/test/java/com/wipro/talentnext/openapi/StudentOpenApiTest.java
```

## Prerequisites

- Java 17 or higher
- Maven 3.8+ (first build downloads `springdoc-openapi-starter-webmvc-ui:3.3.0` from Maven Central)

## Run the Application

```powershell
mvn spring-boot:run
```

The application starts on port **8086** with 5 pre-loaded sample student records (no MySQL required).

## Access Swagger UI & OpenAPI Spec

Once the application is running, open these URLs in your browser:

- **Swagger UI (Interactive API Explorer):** http://localhost:8086/swagger-ui.html
- **OpenAPI 3 JSON Specification:** http://localhost:8086/v3/api-docs
- **OpenAPI 3 YAML Specification:** http://localhost:8086/v3/api-docs.yaml

### How to Execute APIs in Swagger UI

1. Open http://localhost:8086/swagger-ui.html.
2. Expand the **Student Management** tag.
3. Click any endpoint (e.g., `GET /api/students`).
4. Click **Try it out**.
5. Optionally enter query/path parameters or edit the pre-filled JSON request body (for `POST` / `PUT`).
6. Click **Execute** and inspect the HTTP status code, response body, response headers (including `Location` on `201 Created`), and request duration.

## Sample Request Body (`POST /api/students`)

```json
{
  "rollNumber": "CS2024006",
  "name": "Sneha Nair",
  "email": "sneha.nair@university.edu",
  "department": "Data Science",
  "year": 2,
  "gpa": 9.1
}
```

## Run Automated Tests

```powershell
mvn test
```

## Compatibility Note

| Spring Boot Version | Springdoc OpenAPI Version |
|---------------------|---------------------------|
| Spring Boot 3.x     | `springdoc-openapi` 2.x   |
| **Spring Boot 4.2.1** | **`springdoc-openapi` 3.3.0** |

## Screenshots

Save real execution screenshots (Swagger UI overview, executed `GET`/`POST`/`PUT`/`DELETE` responses, and `/v3/api-docs` JSON output) in the `screenshots/` folder.
