# LearnSphere LMS — MySQL Microservices Database Architecture

This directory implements a **Database-per-Service** MySQL 8.0+ architecture across 8 independent Spring Boot microservices.

> **Core Rule:** Foreign keys exist **only inside each service's own database**. Cross-service relationships are stored as plain indexed ID columns (logical references) and resolved through REST APIs (Feign/RestClient) or asynchronous events (Kafka/RabbitMQ).

## Service-to-Database Ownership Matrix

| # | Microservice | Database | Tables Owned | SQL Script |
| --- | --- | --- | --- | --- |
| 1 | **AuthService** | `lms_auth_db` | `roles`, `auth_users`, `user_roles`, `refresh_tokens` | [`01_auth_service_db.sql`](01_auth_service_db.sql) |
| 2 | **UserService** | `lms_user_db` | `users`, `user_preferences` | [`02_user_service_db.sql`](02_user_service_db.sql) |
| 3 | **CourseService** | `lms_course_db` | `courses`, `course_outcomes`, `feedback` | [`03_course_service_db.sql`](03_course_service_db.sql) |
| 4 | **EnrollmentService** | `lms_enrollment_db` | `enrollments`, `progress`, `enrollment_progress_summary` | [`04_enrollment_service_db.sql`](04_enrollment_service_db.sql) |
| 5 | **ContentService** | `lms_content_db` | `lessons`, `materials` | [`05_content_service_db.sql`](05_content_service_db.sql) |
| 6 | **AssessmentService** | `lms_assessment_db` | `assignments`, `submissions`, `quizzes`, `questions`, `attempts` | [`06_assessment_service_db.sql`](06_assessment_service_db.sql) |
| 7 | **CertificateService** | `lms_certificate_db` | `certificates`, `certificate_verification_logs` | [`07_certificate_service_db.sql`](07_certificate_service_db.sql) |
| 8 | **NotificationService** | `lms_notification_db` | `notification_templates`, `notifications` | [`08_notification_service_db.sql`](08_notification_service_db.sql) |

## Logical Cross-Service Architecture (No Cross-DB Foreign Keys)

```mermaid
flowchart LR
  subgraph AUTH["lms_auth_db (AuthService)"]
    A1["roles / auth_users / user_roles / refresh_tokens"]
  end
  subgraph USER["lms_user_db (UserService)"]
    U1["users / user_preferences"]
  end
  subgraph COURSE["lms_course_db (CourseService)"]
    C1["courses / course_outcomes / feedback"]
  end
  subgraph CONTENT["lms_content_db (ContentService)"]
    CT1["lessons / materials"]
  end
  subgraph ENROLL["lms_enrollment_db (EnrollmentService)"]
    E1["enrollments / progress / enrollment_progress_summary"]
  end
  subgraph ASSESS["lms_assessment_db (AssessmentService)"]
    AS1["assignments / submissions / quizzes / questions / attempts"]
  end
  subgraph CERT["lms_certificate_db (CertificateService)"]
    CE1["certificates / certificate_verification_logs"]
  end
  subgraph NOTIF["lms_notification_db (NotificationService)"]
    N1["notifications / notification_templates"]
  end

  USER -. "auth_user_id (logical)" .-> AUTH
  COURSE -. "instructor_id / user_id" .-> USER
  CONTENT -. "course_id" .-> COURSE
  ENROLL -. "user_id" .-> USER
  ENROLL -. "course_id" .-> COURSE
  ENROLL -. "lesson_id" .-> CONTENT
  ASSESS -. "course_id" .-> COURSE
  ASSESS -. "student_id / created_by_user_id" .-> USER
  CERT -. "user_id" .-> USER
  CERT -. "course_id" .-> COURSE
  NOTIF -. "recipient_user_id" .-> USER
```

## Key Design Decisions
- **Zero cross-DB FKs:** Each service can evolve, scale, back up, and deploy independently.
- **Immutable audit snapshots:** `certificates` stores `recipient_name`, `course_title`, and `instructor_name` at issuance time so later profile/course renames never alter issued certificates.
- **Denormalized summary:** `enrollment_progress_summary` avoids scanning raw `progress` rows for dashboard progress bars.
- **Strict data integrity:** `InnoDB`, `utf8mb4_unicode_ci`, `UNIQUE` constraints (e.g., `(user_id, course_id)` on `enrollments` and `certificates`), `CHECK` constraints (`price >= 0`, `rating BETWEEN 1 AND 5`, `score_percent BETWEEN 0 AND 100`), and targeted composite indexes.
- **Least-privilege DB users:** [`00_create_databases_and_users.sql`](00_create_databases_and_users.sql) creates one MySQL account per microservice.

## How to Run the SQL Scripts

Execute in order using MySQL CLI or MySQL Workbench:

```powershell
# PowerShell example (from backend/database/)
Get-Content 00_create_databases_and_users.sql | mysql -u root -p
Get-Content 01_auth_service_db.sql            | mysql -u root -p
Get-Content 02_user_service_db.sql            | mysql -u root -p
Get-Content 03_course_service_db.sql          | mysql -u root -p
Get-Content 04_enrollment_service_db.sql      | mysql -u root -p
Get-Content 05_content_service_db.sql         | mysql -u root -p
Get-Content 06_assessment_service_db.sql      | mysql -u root -p
Get-Content 07_certificate_service_db.sql     | mysql -u root -p
Get-Content 08_notification_service_db.sql    | mysql -u root -p
Get-Content 09_seed_sample_data.sql           | mysql -u root -p
```

> **Note:** Replace the placeholder passwords in `00_create_databases_and_users.sql` and placeholder BCrypt hashes in `09_seed_sample_data.sql` for any real deployment.

## Recommended Module-by-Module Rollout
1. **CourseService** *(already built in `backend/course-service`)* — connect to `lms_course_db` and test with Postman.
2. **AuthService** (`lms_auth_db`) — registration, login, BCrypt hashing, JWT issuance.
3. **UserService** (`lms_user_db`) — profile CRUD and role display sync.
4. **ContentService** (`lms_content_db`) — lessons & materials CRUD per course.
5. **EnrollmentService** (`lms_enrollment_db`) — enrollment flow & lesson progress tracking.
6. **AssessmentService** (`lms_assessment_db`) — assignments, submissions, quizzes, auto-grading.
7. **CertificateService** (`lms_certificate_db`) — auto-issue at 100% completion & public verification.
8. **NotificationService** (`lms_notification_db`) — event-driven in-app & email notifications.
