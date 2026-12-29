# Day 05 - Spring Boot Testing (JUnit 5, Mockito & MockMvc)

## Objective

Master automated backend testing across three layers of the Student Management System:
1. **Pure Unit Tests** (`GpaCalculatorTest`): JUnit 5 `@ParameterizedTest`, `@CsvSource`, `@ValueSource`, exception assertions.
2. **Service Unit Tests** (`StudentServiceTest`): Mockito `@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks`, `@Nested`, `ArgumentCaptor`, `verify(...)`.
3. **Web Layer Slice Tests** (`StudentControllerWebMvcTest`): `@WebMvcTest`, `@MockitoBean`, `MockMvc`, JSONPath assertions, and Jackson `ObjectMapper`.

## Run Tests

```powershell
mvn test
```

## Run Application

```powershell
mvn spring-boot:run
```

Base URL: `http://localhost:8085/api/students`

## Postman Quick Checks

- `GET http://localhost:8085/api/students`
- `GET http://localhost:8085/api/students/1`
- `POST http://localhost:8085/api/students` with `{ "name": "Meera", "email": "meera@uni.edu", "department": "IT", "gpa": 8.8 }`
- `DELETE http://localhost:8085/api/students/1`

## Screenshots

Save real execution screenshots (`mvn test` BUILD SUCCESS summary and Postman results) in the `screenshots/` folder.
