# Day 09 - Eureka Service Discovery & OpenFeign

## Aim
Register Student, Course, and Marks microservices with Netflix Eureka Server and demonstrate service-to-service communication using OpenFeign and Spring Cloud LoadBalancer without hardcoded URLs.

## Objectives
- Set up Eureka Server on port `8761`.
- Register `student-service` (`8081`), `course-service` (`8082`), and `marks-service` (`8083`).
- Inspect registered services on the Eureka dashboard (`http://localhost:8761`).
- Consume `course-service` from `student-service` via `@FeignClient(name = "course-service")`.

## Technologies Used
Java 17, Spring Boot 4.2.1, Spring Cloud 2026.0.0 (Paddington), Netflix Eureka, OpenFeign, Spring Cloud LoadBalancer, Spring Data JPA, MySQL, Maven, JUnit 5, Mockito.

## Exercises Implemented
- **Exercise 1:** `eureka-server` on port `8761` (`@EnableEurekaServer`).
- **Exercise 2–4:** `student-service`, `course-service`, and `marks-service` configured as Eureka clients.
- **Exercise 5:** Eureka dashboard accessible at `http://localhost:8761`.
- **Exercise 6:** `CourseClient` OpenFeign interface with Spring Cloud LoadBalancer resolving `course-service` dynamically.

## Project Structure
```text
Day-09-Eureka-OpenFeign/
├── eureka-server/    (Port 8761)
├── student-service/  (Port 8081 - OpenFeign + LoadBalancer -> course-service)
├── course-service/   (Port 8082)
├── marks-service/    (Port 8083)
├── screenshots/
└── README.md
```

## How to Run (Start Order Matters!)
1. Start MySQL and set `$env:DB_USERNAME` / `$env:DB_PASSWORD`.
2. Start **Eureka Server** first: `cd eureka-server; mvn spring-boot:run`
3. Wait until `http://localhost:8761` loads.
4. Start the three services in separate terminals:
   - `cd course-service; mvn spring-boot:run`
   - `cd marks-service; mvn spring-boot:run`
   - `cd student-service; mvn spring-boot:run`

## Verification Endpoints
- Eureka Dashboard: `http://localhost:8761`
- OpenFeign demo: `http://localhost:8081/students/courses`
- OpenFeign course lookup: `http://localhost:8081/students/courses/1`
- Combined student + courses: `http://localhost:8081/students/1/details`

## Expected Output
- Eureka dashboard lists `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` as `UP`.
- Calling `GET http://localhost:8081/students/1/details` returns the student along with courses fetched from `course-service` via Eureka + OpenFeign.

## Result
Successfully implemented Eureka discovery server, three registered microservices, and declarative OpenFeign communication with LoadBalancer resolution.
