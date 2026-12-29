# Day 11 - Resilience4J Circuit Breaker & Fallback

## Aim
Integrate Resilience4J into `student-service` to handle downstream Course Service failures gracefully using Circuit Breaker, fallback methods, and state transition monitoring (`CLOSED`, `OPEN`, `HALF_OPEN`).

## Circuit Breaker Configuration (`courseServiceCB`)
- `slidingWindowSize`: `4` (`COUNT_BASED`)
- `minimumNumberOfCalls`: `4`
- `failureRateThreshold`: `50%`
- `waitDurationInOpenState`: `10s`
- `permittedNumberOfCallsInHalfOpenState`: `2`
- `automaticTransitionFromOpenToHalfOpenEnabled`: `true`

## Run & Test
```powershell
cd student-service
mvn test
mvn spring-boot:run
```

## Demonstrate CLOSED → OPEN → HALF_OPEN → CLOSED
1. **Live Call (`CLOSED`):** `GET http://localhost:8081/students/1/courses`
2. **Simulate Failure (Fallback):** Call `GET http://localhost:8081/students/1/courses?simulateFailure=true` 3–4 times.
3. **Inspect State (`OPEN`):** `GET http://localhost:8081/circuit-breaker/status` (or `GET http://localhost:8081/actuator/circuitbreakers`)
4. **Wait 10s** (or `POST http://localhost:8081/circuit-breaker/half-open`) to enter **`HALF_OPEN`**.
5. **Recover (`CLOSED`):** Call `GET http://localhost:8081/students/1/courses` twice.

## Screenshots
Add real screenshots of fallback JSON, `/circuit-breaker/status` in `CLOSED`, `OPEN`, and `HALF_OPEN` states, and `mvn test` output to `screenshots/`.
