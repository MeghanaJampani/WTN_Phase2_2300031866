package com.wipro.talentnext.capstone.student;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.config.TopicBuilder;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Map;

@SpringBootApplication
@EnableFeignClients
public class StudentServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @Bean
    public NewTopic studentEventsTopic() {
        return TopicBuilder.name("student-events").partitions(1).replicas(1).build();
    }

    public record CourseDto(Long id, String courseCode, String title, Integer credits, String instructor) {}

    @Entity
    @Table(name = "students")
    public static class Student {
        @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        @NotBlank @Column(nullable = false, unique = true, length = 30) private String rollNumber;
        @NotBlank @Column(nullable = false, length = 100) private String name;
        @NotBlank @Email @Column(nullable = false, unique = true, length = 150) private String email;
        @NotBlank @Column(nullable = false, length = 80) private String department;
        @NotNull @Min(1) @Max(4) @Column(nullable = false) private Integer year;

        public Student() {}
        public Student(String rollNumber, String name, String email, String department, Integer year) {
            this.rollNumber = rollNumber; this.name = name; this.email = email; this.department = department; this.year = year;
        }
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getRollNumber() { return rollNumber; }
        public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getDepartment() { return department; }
        public void setDepartment(String department) { this.department = department; }
        public Integer getYear() { return year; }
        public void setYear(Integer year) { this.year = year; }
    }

    public interface StudentRepository extends JpaRepository<Student, Long> {}

    @FeignClient(name = "course-service")
    public interface CourseClient {
        @GetMapping("/courses")
        List<CourseDto> getAllCourses();
    }

    @Service
    public static class StudentIntegrationService {
        private final CourseClient courseClient;
        private final KafkaTemplate<String, String> kafkaTemplate;
        private final ObjectMapper objectMapper;

        public StudentIntegrationService(CourseClient courseClient,
                                         KafkaTemplate<String, String> kafkaTemplate,
                                         ObjectMapper objectMapper) {
            this.courseClient = courseClient;
            this.kafkaTemplate = kafkaTemplate;
            this.objectMapper = objectMapper;
        }

        @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "courseFallback")
        public List<CourseDto> fetchCoursesSafely() {
            return courseClient.getAllCourses();
        }

        public List<CourseDto> courseFallback(Throwable ex) {
            return List.of(new CourseDto(0L, "CACHE-001", "Course Service Unavailable (Fallback)", 0, "System"));
        }

        public void publishRegistered(Student student) {
            try {
                String json = objectMapper.writeValueAsString(Map.of(
                        "eventType", "STUDENT_REGISTERED",
                        "rollNumber", student.getRollNumber(),
                        "name", student.getName(),
                        "email", student.getEmail()
                ));
                kafkaTemplate.send("student-events", student.getRollNumber(), json);
            } catch (Exception ignored) {
                // In offline mode without Kafka broker, keep REST registration resilient
            }
        }
    }

    @RestController
    @RequestMapping("/students")
    @Tag(name = "Students", description = "Student Registration, OpenFeign, Resilience4J & Kafka APIs")
    public static class StudentController {
        private final StudentRepository repo;
        private final StudentIntegrationService integration;

        public StudentController(StudentRepository repo, StudentIntegrationService integration) {
            this.repo = repo; this.integration = integration;
        }

        @Operation(summary = "List all students")
        @GetMapping public List<Student> getAll() { return repo.findAll(); }

        @Operation(summary = "Register student and publish Kafka event")
        @PostMapping public ResponseEntity<Student> register(@Valid @RequestBody Student student) {
            student.setId(null);
            Student saved = repo.save(student);
            integration.publishRegistered(saved);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }

        @Operation(summary = "Get student details with courses via OpenFeign + Resilience4J")
        @GetMapping("/{id}/details") public ResponseEntity<?> details(@PathVariable Long id) {
            return repo.findById(id)
                    .<ResponseEntity<?>>map(s -> ResponseEntity.ok(Map.of(
                            "student", s,
                            "courses", integration.fetchCoursesSafely()
                    )))
                    .orElseGet(() -> ResponseEntity.notFound().build());
        }
    }
}
