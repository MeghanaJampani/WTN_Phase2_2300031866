# Day 04 - Validation & Centralized Exception Handling

## Objective

Implement request validation using Jakarta Bean Validation (`@Valid`, `@Validated`, `@Pattern`, `@Email`, `@Min`, `@Max`, `@DecimalMin`, `@DecimalMax`), custom runtime exceptions, and centralized JSON error handling with `@RestControllerAdvice`.

## Custom Exceptions

- `StudentNotFoundException` → `404 Not Found`
- `DuplicateResourceException` → `409 Conflict`
- `BusinessRuleViolationException` → `422 Unprocessable Content`

Also handled centrally in `GlobalExceptionHandler`:
- `MethodArgumentNotValidException` → `400 Bad Request` with `fieldErrors` map
- `ConstraintViolationException` → `400 Bad Request`
- `MethodArgumentTypeMismatchException` → `400 Bad Request`
- `HttpMessageNotReadableException` → `400 Bad Request`
- Fallback `Exception` → `500 Internal Server Error`

## Run & Test

```powershell
# Run WebMvcTest validation & exception tests (does not require MySQL)
mvn test

# Run full app (set DB_USERNAME and DB_PASSWORD env vars first)
mvn spring-boot:run
```

## Sample Error Testing (Postman)

Base URL: `http://localhost:8084`

### Invalid Student Payload (`POST /api/students` → `400 Bad Request`)
```json
{
  "rollNumber": "bad",
  "name": "A",
  "email": "not-an-email",
  "department": "",
  "year": 7,
  "gpa": 12.5
}
```

### Valid Student Payload (`POST /api/students` → `201 Created`)
```json
{
  "rollNumber": "CS2024001",
  "name": "Aarav Sharma",
  "email": "aarav@university.edu",
  "department": "Computer Science",
  "year": 3,
  "gpa": 8.9
}
```

## Screenshots

Save real execution screenshots (400 field errors, 404 JSON response, 409 duplicate error, `mvn test` output) in the `screenshots/` folder.
