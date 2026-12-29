# Day 10 - Spring Cloud API Gateway

## Aim
Configure Spring Cloud Gateway (reactive WebFlux) on port `8080` as a single entry point for `student-service`, `course-service`, and `marks-service` using Netflix Eureka discovery and prefix stripping.

## Objectives
- Implement a Spring Cloud Gateway service (`api-gateway`, port `8080`).
- Route `/api/students/**`, `/api/courses/**`, and `/api/marks/**` using `lb://<service-name>`.
- Strip `/api` using `StripPrefix=1` so downstream services receive `/students/**`, `/courses/**`, and `/marks/**`.
- Compare direct microservice access vs. API Gateway access.

## Technologies Used
Java 17, Spring Boot 4.2.1, Spring Cloud 2026.0.0 (`spring-cloud-starter-gateway-server-webflux`), Netflix Eureka, OpenFeign, Spring Cloud LoadBalancer, Spring Data JPA, MySQL, Actuator, Maven, Postman.

## Exercises Implemented
- **Exercise 1:** `api-gateway` configured on port `8080` with `RequestLoggingFilter`.
- **Exercise 2:** Discovery-based routing configured under `spring.cloud.gateway.server.webflux.routes` with `StripPrefix=1`.
- **Exercise 3 & 4:** Postman collection (`Day-10-API-Gateway.postman_collection.json`) testing Gateway and discovery routes.
- **Exercise 5:** Direct vs. Gateway comparison table below.

## Project Structure
```text
Day-10-API-Gateway/
├── eureka-server/   (Port 8761)
├── api-gateway/     (Port 8080)
├── student-service/ (Port 8081)
├── course-service/  (Port 8082)
├── marks-service/   (Port 8083)
├── Day-10-API-Gateway.postman_collection.json
├── screenshots/
└── README.md
```

## Direct Access vs. API Gateway Access (Exercise 5)

| Resource | Direct Service URL | API Gateway URL | Rewritten Backend Path |
|----------|--------------------|-----------------|------------------------|
| Students | `http://localhost:8081/students` | `http://localhost:8080/api/students` | `/students` |
| Student by ID | `http://localhost:8081/students/1` | `http://localhost:8080/api/students/1` | `/students/1` |
| Courses | `http://localhost:8082/courses` | `http://localhost:8080/api/courses` | `/courses` |
| Marks | `http://localhost:8083/marks` | `http://localhost:8080/api/marks` | `/marks` |
| Student + Courses | `http://localhost:8081/students/1/details` | `http://localhost:8080/api/students/1/details` | `/students/1/details` |

## How to Run (Start Order)
1. Start MySQL and set `$env:DB_USERNAME` / `$env:DB_PASSWORD`.
2. `cd eureka-server; mvn spring-boot:run` (wait until `http://localhost:8761` loads)
3. Start `course-service`, `marks-service`, and `student-service`.
4. `cd api-gateway; mvn spring-boot:run`
5. Test via `http://localhost:8080/api/students`, `/api/courses`, `/api/marks` or import `Day-10-API-Gateway.postman_collection.json`.

## Expected Output
- Both direct and gateway URLs return identical JSON payloads.
- Gateway console logs `[API-GATEWAY] Incoming GET /api/students` and completion HTTP status.

## Result
Successfully implemented Spring Cloud Gateway with Eureka discovery, `StripPrefix=1` path rewriting, request logging filter, and Postman comparison collection.
