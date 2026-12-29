package com.wipro.talentnext.capstone.course;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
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

@SpringBootApplication
public class CourseServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @Entity
    @Table(name = "courses")
    public static class Course {
        @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        @NotBlank @Column(nullable = false, unique = true, length = 20)
        private String courseCode;
        @NotBlank @Column(nullable = false, length = 120)
        private String title;
        @NotNull @Column(nullable = false)
        private Integer credits;
        private String instructor;

        public Course() {}
        public Course(String courseCode, String title, Integer credits, String instructor) {
            this.courseCode = courseCode; this.title = title; this.credits = credits; this.instructor = instructor;
        }
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getCourseCode() { return courseCode; }
        public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public Integer getCredits() { return credits; }
        public void setCredits(Integer credits) { this.credits = credits; }
        public String getInstructor() { return instructor; }
        public void setInstructor(String instructor) { this.instructor = instructor; }
    }

    public interface CourseRepository extends JpaRepository<Course, Long> {}

    @RestController
    @RequestMapping("/courses")
    @Tag(name = "Courses", description = "Course Management Service APIs")
    public static class CourseController {
        private final CourseRepository repo;
        public CourseController(CourseRepository repo) { this.repo = repo; }

        @Operation(summary = "List all courses")
        @GetMapping public List<Course> getAll() { return repo.findAll(); }

        @Operation(summary = "Get course by ID")
        @GetMapping("/{id}") public ResponseEntity<Course> getById(@PathVariable Long id) {
            return repo.findById(id).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
        }

        @Operation(summary = "Create course")
        @PostMapping public ResponseEntity<Course> create(@Valid @RequestBody Course c) {
            c.setId(null); return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(c));
        }

        @Operation(summary = "Delete course")
        @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
            if (!repo.existsById(id)) return ResponseEntity.notFound().build();
            repo.deleteById(id); return ResponseEntity.noContent().build();
        }
    }
}
