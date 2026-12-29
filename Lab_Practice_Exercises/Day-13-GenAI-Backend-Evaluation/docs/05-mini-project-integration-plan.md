# Exercise 5: Backend Mini-Project Integration Checklist (Day 14 Blueprint)

| Component | Port | Responsibility | Verification |
|-----------|------|----------------|--------------|
| `eureka-server` | 8761 | Service registry & discovery | Dashboard shows all 4 clients `UP` |
| `api-gateway` | 8080 | Single entry point (`/api/**`, `StripPrefix=1`) | Routes to `student`, `course`, `marks` |
| `student-service` | 8081 | CRUD, OpenFeign → `course-service`, Resilience4J CB, Kafka Producer, Swagger | `/swagger-ui.html`, fallback JSON, Kafka event |
| `course-service` | 8082 | CRUD, MySQL `coursedb`, Swagger | `/swagger-ui.html`, `/courses` |
| `marks-service` | 8083 | CRUD, MySQL `marksdb`, Kafka Consumer (`student-events`), Swagger | `/events`, `/marks` |
| Kafka Broker | 9092 | Async event backbone (`student-events`) | `docker compose up -d` |
| MySQL | 3306 | Isolated DBs (`studentdb`, `coursedb`, `marksdb`) | SQL scripts initialized |
