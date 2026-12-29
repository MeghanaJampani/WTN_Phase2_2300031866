# Progress Tracker - Wipro TalentNext Phase 2

> Last Updated: 2026-12-29
> Note: Empty `screenshots/` folders were removed from Days 01–20 per request. No `screenshots/` folders were created for Days 21–33 (pre-existing empty folders created during initial scaffolding were left untouched because deletion was scoped to Days 01–20).

| Day | Exercise Title | Implementation Status | Build Status | Test Status | Notes |
|-----|----------------|-----------------------|--------------|-------------|-------|
| Day 01 | Day-01-Spring-REST | Complete | PASS | PASS | `mvn test` passed (Spring Boot 4.2.1 + MockMvc) |
| Day 02 | Day-02-Spring-Data-JPA | Complete | PASS | PASS | `mvn test` passed (Mockito unit tests); live MySQL runtime manual |
| Day 03 | Day-03-JPA-Advanced | Complete | PASS | PASS | `mvn test` passed (Mockito unit tests); live MySQL runtime manual |
| Day 04 | Day-04-Exception-Handling | Complete | PASS | PASS | `mvn test` passed (`@WebMvcTest` + `@RestControllerAdvice`) |
| Day 05 | Day-05-Spring-Testing | Complete | PASS | PASS | `mvn test` passed (24/24 tests) |
| Day 06 | Day-06-OpenAPI-Swagger | Complete | PASS | PASS | `mvn test` passed (4/4 tests, Springdoc 3.3.0) |
| Day 07 | Day-07-Monolith-Architecture | Complete | PASS | PASS | `mvn test` passed; live MySQL runtime manual |
| Day 08 | Day-08-Microservices-Split | Complete | PASS | PASS | All 3 services `mvn test` passed; MySQL runtime manual |
| Day 09 | Day-09-Eureka-OpenFeign | Complete | PASS | PASS | All 4 projects `mvn test` passed; live Eureka/MySQL runtime manual |
| Day 10 | Day-10-API-Gateway | Complete | PASS | PASS | All 5 projects `mvn test` passed; live Gateway/Eureka/MySQL manual |
| Day 11 | Day-11-Resilience4J | Complete | PASS | PASS | `mvn test` passed (`CLOSED`→`OPEN`→`HALF_OPEN`→`CLOSED` + fallback) |
| Day 12 | Day-12-Kafka-Event-Driven | Complete | PASS | PASS | Producer & consumer unit tests passed; live Kafka broker manual |
| Day 13 | Day-13-GenAI-Backend-Evaluation | Complete | PASS | PASS | Docs + SQL + refactored service `mvn test` passed |
| Day 14 | Day-14-Backend-Mini-Project | Complete | PASS | PASS | All 5 capstone projects `mvn test` passed; live Kafka/MySQL manual |
| Day 15 | Day-15-React-Setup | Complete | NOT TESTED | N/A | Build task was canceled during server restart; run `npm install && npm run build` |
| Day 16 | Day-16-React-Components | Complete | NOT TESTED | N/A | Build task was canceled during server restart; run `npm install && npm run build` |
| Day 17 | Day-17-React-Props-State | Complete | NOT TESTED | N/A | Build task was canceled during server restart; run `npm install && npm run build` |
| Day 18 | Day-18-React-Events-Refs-Lifecycle | Complete | NOT TESTED | N/A | Build task was canceled during server restart; run `npm install && npm run build` |
| Day 19 | Day-19-React-Forms | Complete | NOT TESTED | N/A | Build task was canceled during server restart; run `npm install && npm run build` |
| Day 20 | Day-20-React-HOC-RenderProps | Complete | NOT TESTED | N/A | Build task was canceled during server restart; run `npm install && npm run build` |
| Day 21 | Day-21-React-Context-Router | Complete | PASS | N/A | `vite build` passed (175.76 kB) |
| Day 22 | Day-22-React-Routing-NodeJS | Complete | PASS | PASS | Node.js core demo (Buffer/fs/Streams) + 6 HTTP endpoints + client `vite build` passed |
| Day 23 | Day-23-React-Backend-Integration | Complete | PASS | PASS | Spring Boot `mvn test` (1/1) + React/Axios `vite build` (214.49 kB) passed |
| Day 24 | Day-24-TypeScript-Fundamentals | Complete | PASS | PASS | `tsc && node dist/index.js` passed (5/5 student analytics printed) |
| Day 25 | Day-25-Angular-Setup | Complete | PASS | N/A | `ng build` passed (130.92 kB, Angular 19) |
| Day 26 | Day-26-Angular-Data-Binding | Complete | PASS | N/A | `ng build` passed (181.38 kB, Angular 19) |
| Day 27 | Day-27-Angular-Directives-Pipes | Complete | PASS | N/A | `ng build` passed (230.18 kB, Angular 19) |
| Day 28 | Day-28-Angular-Component-Communication | Complete | PASS | N/A | `ng build` passed (145.77 kB, Angular 19) |
| Day 29 | Day-29-Angular-Lifecycle | Complete | PASS | N/A | `ng build` passed (142.47 kB, Angular 19; loop guard added) |
| Day 30 | Day-30-Angular-Services | Complete | PASS | N/A | `ng build` passed (190.08 kB, Angular 19) |
| Day 31 | Day-31-Angular-Routing-REST | Complete | PASS | N/A | `ng build` passed (309.86 kB); live backend integration manual |
| Day 32 | Day-32-Angular-Forms | Complete | PASS | N/A | `ng build` passed (224.75 kB); live backend submission manual |
| Day 33 | Day-33-Angular-Material | Complete | PASS | N/A | `ng build` passed (671.86 kB, Angular Material 19); live backend CRUD manual |

## Cleanup Status

- All generated `target/`, `node_modules/`, `dist/`, and `.angular/` directories have been removed from the workspace.
- No Git repository initialized and nothing pushed to GitHub.
- No files outside `Lab_Practice_Exercises` were modified.
