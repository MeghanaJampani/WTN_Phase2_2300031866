# Exercise 4: Code Review — Before vs After

## Original (Anti-Patterns)
- Field injection (`@Autowired` on private field) makes unit testing harder.
- Exposes raw JPA entity directly in controller responses.
- Missing duplicate-email check and null handling.
- Returns `null` when student ID does not exist.
- Hardcoded strings and swallowed exceptions.

```java
// BEFORE (Not recommended)
@Service
public class StudentServiceBad {
    @Autowired
    private StudentRepository repo;

    public Student get(Long id) {
        return repo.findById(id).orElse(null); // hides 404 case
    }
}
```

## Improved (Applied in `evaluation-demo/`)
- **Constructor injection** for explicit dependencies & easy Mockito testing.
- **Immutable Java `record` DTOs** (`StudentRequest`, `StudentResponse`).
- **Explicit validation** (`@Valid` / blank checks) and **case-insensitive uniqueness check**.
- **Domain exception** (`StudentNotFoundException`, `DuplicateStudentException`) mapped centrally to `404` / `409`.
- **Unit tested** with JUnit 5 + Mockito.
