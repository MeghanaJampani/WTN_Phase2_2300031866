# Day 08 - Convert Monolith to Microservices

## Aim
Split the monolithic Student Management System into three independent Spring Boot microservices with separate MySQL databases.

## Objectives
- Build `student-service` (8081), `course-service` (8082), and `marks-service` (8083).
- Apply the **Database-per-Service** pattern (`studentdb`, `coursedb`, `marksdb`).
- Provide SQL initialization scripts and a Postman collection for independent testing.

## Technologies Used
Java 17, Spring Boot 4.2.1, Spring Web MVC, Spring Data JPA, Jakarta Validation, MySQL, Maven, JUnit 5, Mockito, Postman.

## Exercises Implemented
- **Exercise 1 & 2:** Three standalone Spring Boot Maven applications with entity, repository, service, controller, exception handler, `application.yml`, and unit tests.
- **Exercise 3:** Separate MySQL database scripts in `database/` (`01-create-databases.sql`, `02-studentdb.sql`, `03-coursedb.sql`, `04-marksdb.sql`). Credentials use `${DB_USERNAME:root}` and `${DB_PASSWORD:}` env vars.
- **Exercise 4:** Complete Postman v2.1 collection saved at `Day-08-Microservices.postman_collection.json`.

## Project Structure
```text
Day-08-Microservices-Split/
├── student-service/   (Port 8081 -> studentdb)
├── course-service/    (Port 8082 -> coursedb)
├── marks-service/     (Port 8083 -> marksdb)
├── database/
│   ├── 01-create-databases.sql
│   ├── 02-studentdb.sql
│   ├── 03-coursedb.sql
│   └── 04-marksdb.sql
├── Day-08-Microservices.postman_collection.json
├── screenshots/
└── README.md
```

## How to Run
```powershell
# 1. Initialize MySQL databases and sample data
mysql -u root -p < database/01-create-databases.sql
mysql -u root -p < database/02-studentdb.sql
mysql -u root -p < database/03-coursedb.sql
mysql -u root -p < database/04-marksdb.sql

# 2. Set credentials (once per terminal)
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"

# 3. Start each service in its own terminal
cd student-service; mvn spring-boot:run
cd course-service;  mvn spring-boot:run
cd marks-service;   mvn spring-boot:run
```

## API Endpoints
- `http://localhost:8081/students` (`GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}`, `?department=`)
- `http://localhost:8082/courses` (`GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}`)
- `http://localhost:8083/marks` (`GET`, `GET /{id}`, `GET /student/{studentId}`, `GET /course/{courseId}`, `POST`, `PUT /{id}`, `DELETE /{id}`)

## Expected Output
Each microservice boots independently on its port, reads/writes its own database, and returns clean JSON CRUD responses and structured `400`/`404`/`409` errors.

## Result
Successfully split the monolith into three independently buildable and runnable Spring Boot microservices with isolated databases, SQL scripts, and Postman collection.
