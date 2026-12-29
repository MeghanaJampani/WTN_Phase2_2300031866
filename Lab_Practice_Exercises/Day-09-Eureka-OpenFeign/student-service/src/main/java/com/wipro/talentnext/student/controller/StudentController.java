package com.wipro.talentnext.student.controller;

import com.wipro.talentnext.student.client.CourseClient;
import com.wipro.talentnext.student.dto.StudentDtos.CourseDto;
import com.wipro.talentnext.student.dto.StudentDtos.StudentWithCoursesResponse;
import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.repository.StudentRepository;
import feign.FeignException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository repository;
    private final CourseClient courseClient;

    public StudentController(StudentRepository repository, CourseClient courseClient) {
        this.repository = repository;
        this.courseClient = courseClient;
    }

    @GetMapping
    public List<Student> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        student.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(student));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Exercise 6: Demonstrates Eureka + Spring Cloud LoadBalancer + OpenFeign call
     * to course-service using service name only (no hardcoded URL).
     */
    @GetMapping("/{id}/details")
    public ResponseEntity<?> getStudentWithCourses(@PathVariable Long id) {
        Student student = repository.findById(id).orElse(null);
        if (student == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Student not found with ID: " + id));
        }
        try {
            List<CourseDto> courses = courseClient.getAllCourses();
            StudentWithCoursesResponse response = new StudentWithCoursesResponse(
                    student.getId(),
                    student.getRollNumber(),
                    student.getName(),
                    student.getEmail(),
                    student.getDepartment(),
                    student.getYear(),
                    courses
            );
            return ResponseEntity.ok(response);
        } catch (FeignException ex) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("error", "Course service unavailable via Eureka/OpenFeign: " + ex.getMessage()));
        }
    }

    @GetMapping("/courses")
    public ResponseEntity<?> fetchCoursesViaFeign() {
        try {
            return ResponseEntity.ok(courseClient.getAllCourses());
        } catch (FeignException ex) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("error", "Course service unavailable: " + ex.getMessage()));
        }
    }

    @GetMapping("/courses/{courseId}")
    public ResponseEntity<?> fetchCourseByIdViaFeign(@PathVariable Long courseId) {
        try {
            return ResponseEntity.ok(courseClient.getCourseById(courseId));
        } catch (FeignException.NotFound ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Course not found with ID: " + courseId));
        } catch (FeignException ex) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("error", "Course service unavailable: " + ex.getMessage()));
        }
    }
}
