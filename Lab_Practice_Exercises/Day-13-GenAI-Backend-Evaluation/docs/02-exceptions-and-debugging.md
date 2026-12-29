# Exercise 2: Spring Boot Exceptions & Debugging Guide

| Exception | Typical Cause | Debugging Step | Recommended Fix |
|-----------|---------------|----------------|-----------------|
| `NoSuchBeanDefinitionException` | Missing `@Service`, `@Repository`, or wrong package scan root | Check `@SpringBootApplication` package hierarchy | Move component under main package or add stereotype annotation |
| `MethodArgumentNotValidException` | Request JSON violates `@Valid` constraints | Inspect `BindingResult.getFieldErrors()` | Map field errors in `@RestControllerAdvice` -> `400 Bad Request` |
| `LazyInitializationException` | Accessing lazy JPA relation outside transaction/session | Check `open-in-view=false` and stack trace line | Use `JOIN FETCH` JPQL or DTO projection inside `@Transactional(readOnly = true)` |
| `DataIntegrityViolationException` | Duplicate unique key (`email`, `roll_number`) or null FK | Check SQL constraint name in Hibernate log | Pre-check uniqueness & return `409 Conflict` |
| `FeignException$ServiceUnavailable` | Target microservice down or not registered in Eureka | Open `http://localhost:8761` dashboard | Start target service; wrap call with Resilience4J `@CircuitBreaker` |
| `UnknownHostException` / Kafka connect error | Kafka broker not running on `localhost:9092` | Verify `docker compose ps` & port 9092 | Start Kafka KRaft broker before running services |
| `PortInUseException` | Previous server still bound to 8080/8081/8761 | `netstat -ano | findstr :8081` | Stop stale process or override `SERVER_PORT` |
