# Day 14 - Backend Mini Project (Student Management Microservices)

## Features Integrated
1. **Student Registration Service (`8081`)** — MySQL `studentdb`, Eureka Client, OpenFeign → `course-service`, **Resilience4J CircuitBreaker + fallback**, **Kafka Producer** (`student-events`), **Swagger UI** (`/swagger-ui.html`).
2. **Course Management Service (`8082`)** — MySQL `coursedb`, Eureka Client, **Swagger UI**.
3. **Marks Management Service (`8083`)** — MySQL `marksdb`, Eureka Client, **Kafka Consumer** (`student-events`), **Swagger UI**.
4. **Eureka Discovery Server (`8761`)** — Dashboard at `http://localhost:8761`.
5. **Spring Cloud API Gateway (`8080`)** — Routes `/api/students/**`, `/api/courses/**`, `/api/marks/**` with `StripPrefix=1`.
6. **Apache Kafka (`9092`)** — `docker-compose.yml` (KRaft mode).
7. **MySQL (`3306`)** — SQL scripts in `database/`.
8. **JUnit 5 + Mockito** unit tests inside every microservice.

## Startup Order
1. `docker compose up -d` (starts Kafka)
2. Run SQL scripts in `database/` and set `$env:DB_USERNAME` / `$env:DB_PASSWORD`.
3. `cd eureka-server; mvn spring-boot:run`
4. `cd course-service; mvn spring-boot:run`
5. `cd marks-service; mvn spring-boot:run`
6. `cd student-service; mvn spring-boot:run`
7. `cd api-gateway; mvn spring-boot:run`

## Architecture & Postman
- Diagram: [ARCHITECTURE.md](ARCHITECTURE.md)
- Postman Collection: [Day-14-Mini-Project.postman_collection.json](Day-14-Mini-Project.postman_collection.json)
- Swagger UIs: `:8081/swagger-ui.html`, `:8082/swagger-ui.html`, `:8083/swagger-ui.html`

## Screenshots
Add real screenshots of Eureka dashboard, Gateway responses, Swagger UI, Kafka event consumption, and fallback JSON in `screenshots/`.
