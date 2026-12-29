# 🎓 Learning Management System (LMS)

### A Full Stack Online Learning Platform

A modern, responsive, and user-friendly Learning Management System
developed using React JS, Spring Boot Microservices, and MySQL.

The platform provides a centralized environment where students,
instructors, and administrators can manage online learning activities
efficiently.

Students can enroll in courses completely FREE, access educational
materials, complete assignments, attempt quizzes, track learning
progress, and earn certificates.

---

## 📌 Project Overview

The Learning Management System (LMS) is a Java Full Stack web
application designed to simplify online education.

It provides role-based access for three types of users:

- 👨‍🎓 Students
- 👨‍🏫 Instructors
- 👨‍💼 Administrators

The application follows a microservices-based architecture,
allowing different modules to operate independently.

---

## ✨ Key Features

### 🎓 Student Module

- Student registration and secure login
- Browse available courses
- FREE course enrollment
- Access video lectures and PDF materials
- Submit assignments
- Attend online quizzes
- Track course completion progress
- Download course completion certificates
- Provide course feedback and ratings
- Manage student profile

### 👨‍🏫 Instructor Module

- Instructor registration and login
- Create and manage courses
- Upload learning videos and documents
- Create assignments and quizzes
- View enrolled students
- Evaluate student submissions
- Monitor student learning progress
- Manage course content

### 🛡️ Admin Module

- Admin authentication
- Manage students and instructors
- Manage courses
- Monitor course enrollments
- View platform statistics
- Manage user access and permissions
- Monitor learning activities

---

## 💻 Technology Stack

### Frontend

- React JS
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios
- React Router

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- Spring Cloud Gateway
- Eureka Service Discovery

### Database

- MySQL

### Security

- JWT Authentication
- Role-Based Access Control (RBAC)
- Password Encryption/Hashing

### Additional Technologies

- Apache Kafka
- Swagger / OpenAPI
- JUnit
- Mockito
- Maven
- Git & GitHub

### Development Tools

- Visual Studio Code
- Google Antigravity
- MySQL Workbench
- Postman
- Spring Initializr

---

## 🏗️ System Architecture

The application follows a microservices-based architecture.

```text
                  React JS Frontend
                          |
                          v
                     API Gateway
                          |
          ---------------------------------
          |               |               |
          v               v               v
      AuthService     UserService     CourseService
          |               |               |
          v               v               v
   EnrollmentService ContentService AssessmentService
          |               |               |
          v               v               v
   CertificateService NotificationService
                          |
                          v
                 MySQL Databases
```

Each microservice is responsible for specific business operations
and communicates through REST APIs.

Apache Kafka supports asynchronous communication.

---

## 🔧 Microservices

| Microservice | Responsibility |
|-------------|----------------|
| AuthService | User authentication and JWT |
| UserService | Student and instructor profiles |
| CourseService | Course creation and management |
| EnrollmentService | Free course enrollment |
| ContentService | Video and document management |
| AssessmentService | Assignments and quizzes |
| CertificateService | Certificate generation |
| NotificationService | User notifications |
| API Gateway | API request routing |
| Eureka Server | Service discovery |

---

## 🔐 Authentication and Authorization

The application uses Spring Security and JWT authentication.

Supported roles:

- ADMIN
- INSTRUCTOR
- STUDENT

Each user can access features based on their assigned role.

---

## 📚 Free Course Enrollment

All courses on the platform are completely FREE.

Students do not need to make payments or purchase subscriptions.

### Enrollment Process

1. Student registers an account.
2. Student logs in securely.
3. Student browses available courses.
4. Student selects a course.
5. Student clicks **Enroll Now**.
6. Enrollment details are saved in MySQL.
7. Student receives access to course materials.
8. Student starts learning immediately.

**No payment gateway or payment verification is required.**

---

## 🏠 Application Pages

### Public Pages

- Landing Page
- Login Page
- Registration Page
- Available Courses
- About Us

### Student Pages

- Student Dashboard
- Browse Courses
- My Courses
- Course Learning Page
- Assignments
- Quizzes
- Learning Progress
- Certificates
- Profile

### Instructor Pages

- Instructor Dashboard
- Create Course
- Manage Courses
- Upload Materials
- Create Assignments
- Create Quizzes
- View Students

### Admin Pages

- Admin Dashboard
- Manage Users
- Manage Courses
- Monitor Enrollments

---

## 🗄️ Database Design

The application uses MySQL for persistent data storage.

Main database entities include:

- Users
- Roles
- Courses
- Enrollments
- Lessons
- Learning Materials
- Assignments
- Submissions
- Quizzes
- Quiz Attempts
- Learning Progress
- Certificates
- Feedback
- Notifications

Each microservice can maintain its own database schema.

---

## 📂 Project Structure

```text
Learning-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── dashboards/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── auth-service/
│   ├── user-service/
│   ├── course-service/
│   ├── enrollment-service/
│   ├── content-service/
│   ├── assessment-service/
│   ├── certificate-service/
│   ├── notification-service/
│   ├── api-gateway/
│   └── discovery-server/
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Install the following:

- Java JDK 21
- Node.js and npm
- MySQL Server
- Maven
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Learning-Management-System.git
```

```bash
cd Learning-Management-System
```

### 2. Run the Frontend

```bash
cd frontend
```

```bash
npm install
```

```bash
npm run dev
```

The React application typically runs at:

http://localhost:5173

### 3. Configure MySQL

Create the required databases.

Update the Spring Boot database configuration
using environment variables.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/lms_course_db
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

### 4. Run the Backend

Navigate to a Spring Boot microservice directory.

Example:

```bash
cd backend/course-service
```

Run:

```bash
mvn spring-boot:run
```

Start the other required microservices according
to their configuration.

---

## 🧪 Testing

The project is designed to support:

- REST API testing using Postman
- Unit testing using JUnit
- Mock testing using Mockito
- API documentation using Swagger/OpenAPI
- Frontend form validation
- Authentication and authorization testing

---

## 🎯 Project Objectives

- Develop a full-stack online learning platform
- Implement role-based authentication
- Provide free online course enrollment
- Enable course and content management
- Support assignments and online assessments
- Track student learning progress
- Generate completion certificates
- Implement RESTful microservices
- Integrate React JS with Spring Boot and MySQL

---

## 🔮 Future Enhancements

- Live online classes
- Real-time chat between students and instructors
- Discussion forums
- AI-based course recommendations
- Advanced learning analytics
- Mobile application support
- Multilingual learning content

---

## 👩‍💻 Developed By

**Jampani Yuva Naga Meghana**

Java Full Stack Development

Capstone Project: Learning Management System

---

## 📄 Project Purpose

This project is developed for educational and academic purposes
as part of a Java Full Stack Development capstone project.

The objective is to demonstrate frontend development,
backend microservices, database integration, authentication,
and modern web application development practices.
