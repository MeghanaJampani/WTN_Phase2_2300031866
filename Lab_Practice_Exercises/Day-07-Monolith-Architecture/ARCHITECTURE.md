# Day 07 - Monolithic Architecture Diagram & Comparison

## Architecture Diagram (Exercise 3)

```mermaid
flowchart TD
    Client["Client (Postman / Browser / Frontend)"]
    subgraph Monolith["Spring Boot Monolithic Application (Port 8087)"]
        Dept["Department Module\n(/api/departments)"]
        Stud["Student Module\n(/api/students)"]
        Course["Course Module\n(/api/courses)"]
        Marks["Marks Module\n(/api/marks)"]
        Stud -->|"belongs to (@ManyToOne)"| Dept
        Stud -->|"enrolls in (@ManyToMany)"| Course
        Marks -->|"awarded to (@ManyToOne)"| Stud
        Marks -->|"for (@ManyToOne)"| Course
    end
    DB[("Single MySQL Database\nstudent_monolith_db")]

    Client -->|"HTTP / REST JSON"| Monolith
    Dept --> DB
    Stud --> DB
    Course --> DB
    Marks --> DB
```

## Module Dependencies (Exercise 2)

| Module | Depends On | Relationship |
|--------|------------|--------------|
| `Department` | None | Core academic unit |
| `Course` | None | Core subject catalog |
| `Student` | `Department`, `Course` | Many-to-One with Department; Many-to-Many with Course (`student_courses`) |
| `Marks` | `Student`, `Course` | Many-to-One with Student and Many-to-One with Course |

## Monolithic vs Microservices Architecture (Exercise 4)

| Aspect | Monolithic Architecture | Microservices Architecture |
|--------|-------------------------|----------------------------|
| **Deployment** | Single deployable JAR/WAR; any module change requires redeploying the entire application. | Each service deploys independently (e.g., `student-service`, `course-service`, `marks-service`). |
| **Scalability** | Must scale the entire application horizontally even if only one module has high load. | Scale individual services independently based on demand. |
| **Maintenance** | Simple to start with; becomes harder to change safely as codebase and team grow. | Clear bounded contexts per service; requires extra DevOps/CI-CD discipline. |
| **Fault Isolation** | A crash or memory leak in one module (e.g., Marks) can bring down the whole application. | Failures are isolated to a single service when paired with timeouts/circuit breakers. |
| **Communication** | Fast, reliable in-process Java method calls and shared ACID database transactions. | Network calls over HTTP/REST (OpenFeign) or messaging (Kafka); requires handling latency and partial failure. |
