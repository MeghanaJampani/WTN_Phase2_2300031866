# Wipro TalentNext Phase 2 - Lab Practice Exercises

This workspace contains the 33 day-wise hands-on lab exercises for **Wipro TalentNext Phase 2**, built around the common **Student Management System** domain wherever appropriate.

> **Note on Source Document:** No attached `HANDS-ON LAB EXERCISES` document was found inside `Lab_Practice_Exercises` (or its parent folder) when this workspace was initialized. Exercises are structured using standard, beginner-friendly Wipro TalentNext Phase 2 requirements matching the 33 specified day-wise topics, and can be adjusted immediately if the original document is provided.

## Technology Stack

- **Backend:** Java 17 (source/target), Spring Boot 4.2.1, Spring Data JPA, Hibernate, MySQL, Spring Validation, Spring Cloud (Eureka, OpenFeign, Gateway), Resilience4J, Apache Kafka, OpenAPI/Swagger
- **Testing & Tools:** Maven, JUnit Jupiter, Mockito, MockMvc, Postman
- **Frontend:** React JS (Vite, JavaScript), Node.js, TypeScript, Angular, Angular Material

## Environment Note

During local verification:
- JDK 23 is installed (`C:\Program Files\Java\jdk-23`), Maven compiles with `<java.version>17</java.version>`.
- Maven 3.10.2 is available in the local Maven wrapper cache (`~/.m2/wrapper/dists/apache-maven-3.10.2/.../bin/mvn.cmd`).
- Spring Boot `4.2.1` starters (including `spring-boot-starter-webmvc`, `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`, `spring-boot-starter-webmvc-test`, `spring-boot-starter-data-jpa-test`, `mysql-connector-j`, `junit-jupiter`, `mockito-core`) are cached locally for offline compilation and unit testing.

## 33-Day Exercise Index

| Day | Folder | Objective |
|-----|--------|-----------|
| Day 01 | `Day-01-Spring-REST` | Build RESTful CRUD APIs for Students using Spring Boot MVC (`@RestController`, DTOs, in-memory repository, sample records). |
| Day 02 | `Day-02-Spring-Data-JPA` | Persist Student records with Spring Data JPA, entity mapping, MySQL configuration, and derived query methods. |
| Day 03 | `Day-03-JPA-Advanced` | Implement entity relationships (`@ManyToOne`, `@OneToMany`, `@ManyToMany`), JPQL/native queries, pagination, and sorting. |
| Day 04 | `Day-04-Exception-Handling` | Add Bean Validation (`jakarta.validation`), custom exceptions, and centralized `@RestControllerAdvice` error responses. |
| Day 05 | `Day-05-Spring-Testing` | Write unit tests (JUnit 5 + Mockito) and web slice tests (`@WebMvcTest` + `MockMvc`) for the Student service and controller. |
| Day 06 | `Day-06-OpenAPI-Swagger` | Document Student REST APIs using OpenAPI 3 / Swagger UI annotations. |
| Day 07 | `Day-07-Monolith-Architecture` | Build a complete monolithic Student & Course Management application with layered architecture. |
| Day 08 | `Day-08-Microservices-Split` | Split the monolith into independent Student Service and Course Service microservices. |
| Day 09 | `Day-09-Eureka-OpenFeign` | Add Netflix Eureka service discovery and inter-service calls with OpenFeign. |
| Day 10 | `Day-10-API-Gateway` | Route client traffic through Spring Cloud Gateway to Student and Course services. |
| Day 11 | `Day-11-Resilience4J` | Add Circuit Breaker, Retry, and fallback handling with Resilience4J. |
| Day 12 | `Day-12-Kafka-Event-Driven` | Publish and consume Student enrollment events using Apache Kafka. |
| Day 13 | `Day-13-GenAI-Backend-Evaluation` | Explore GenAI-assisted backend code review, prompt templates, and evaluation checklist. |
| Day 14 | `Day-14-Backend-Mini-Project` | Complete backend capstone combining Student, Course, and Enrollment APIs. |
| Day 15 | `Day-15-React-Setup` | Set up a React + Vite project and verify component rendering. |
| Day 16 | `Day-16-React-Components` | Build reusable functional Student UI components using JSX. |
| Day 17 | `Day-17-React-Props-State` | Manage Student lists and filters using props and `useState`. |
| Day 18 | `Day-18-React-Events-Refs-Lifecycle` | Handle DOM events, `useRef`, and `useEffect` lifecycle hooks. |
| Day 19 | `Day-19-React-Forms` | Create controlled Student registration forms with client-side validation. |
| Day 20 | `Day-20-React-HOC-RenderProps` | Implement reusable UI logic with Higher-Order Components and Render Props. |
| Day 21 | `Day-21-React-Context-Router` | Share global state via Context API and navigate views with React Router. |
| Day 22 | `Day-22-React-Routing-NodeJS` | Combine multi-page React routing with a lightweight Node.js/Express API. |
| Day 23 | `Day-23-React-Backend-Integration` | Connect React frontend to the Spring Boot Student REST API with CRUD operations. |
| Day 24 | `Day-24-TypeScript-Fundamentals` | Practice TypeScript types, functions, arrays, interfaces, classes, and inheritance. |
| Day 25 | `Day-25-Angular-Setup` | Initialize an Angular workspace and configure the root Student app component. |
| Day 26 | `Day-26-Angular-Data-Binding` | Use interpolation, property binding, event binding, and two-way binding (`ngModel`). |
| Day 27 | `Day-27-Angular-Directives-Pipes` | Apply structural/attribute directives and built-in/custom pipes for Student data. |
| Day 28 | `Day-28-Angular-Component-Communication` | Share data between parent and child components via `@Input` and `@Output`. |
| Day 29 | `Day-29-Angular-Lifecycle` | Demonstrate Angular lifecycle hooks (`ngOnInit`, `ngOnChanges`, `ngOnDestroy`). |
| Day 30 | `Day-30-Angular-Services` | Encapsulate Student data access in injectable Angular services with DI. |
| Day 31 | `Day-31-Angular-Routing-REST` | Add Angular Router views and integrate REST calls with `HttpClient`. |
| Day 32 | `Day-32-Angular-Forms` | Build template-driven and reactive Student forms with validation. |
| Day 33 | `Day-33-Angular-Material` | Style the Student Management UI using Angular Material tables, dialogs, and forms. |

## Conventions

- Every day folder contains complete source code, configuration files, `README.md` with run/test instructions, and an empty `screenshots/` folder for real execution screenshots.
- Generated build artifacts (`target/`, `node_modules/`, `dist/`) and secrets are excluded from this repository.
- Progress is tracked in [PROGRESS.md](PROGRESS.md).
