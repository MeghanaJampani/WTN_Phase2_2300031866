# Day 14 - Backend Mini Project Architecture Diagram

```mermaid
flowchart LR
    Client["Client / Postman / Frontend"]
    GW["API Gateway\n(Port 8080)"]
    Eureka["Eureka Server\n(Port 8761)"]
    Student["Student Registration Service\n(Port 8081)\nOpenFeign + Resilience4J + Kafka Producer + Swagger"]
    Course["Course Management Service\n(Port 8082)\nSwagger"]
    Marks["Marks Management Service\n(Port 8083)\nKafka Consumer + Swagger"]
    Kafka[["Apache Kafka\nTopic: student-events\n(Port 9092)"]]
    SDB[("MySQL: studentdb")]
    CDB[("MySQL: coursedb")]
    MDB[("MySQL: marksdb")]

    Client -->|"/api/students/**, /api/courses/**, /api/marks/**"| GW
    GW -.->|"Discovery"| Eureka
    Student -.->|"Register"| Eureka
    Course -.->|"Register"| Eureka
    Marks -.->|"Register"| Eureka
    GW --> Student
    GW --> Course
    GW --> Marks
    Student -->|"OpenFeign + CircuitBreaker"| Course
    Student -->|"Publish STUDENT_REGISTERED"| Kafka
    Kafka -->|"Consume"| Marks
    Student --> SDB
    Course --> CDB
    Marks --> MDB
```
