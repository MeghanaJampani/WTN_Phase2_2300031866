package com.wipro.talentnext.capstone.marks;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@SpringBootApplication
public class MarksServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }

    @Entity
    @Table(name = "marks")
    public static class Marks {
        @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        @NotNull @Column(nullable = false) private Long studentId;
        @NotNull @Column(nullable = false) private Long courseId;
        @NotNull @DecimalMin("0.0") @DecimalMax("100.0") @Column(nullable = false) private Double score;
        @Column(nullable = false, length = 5) private String grade;
        @NotBlank @Column(nullable = false, length = 20) private String semester;

        public Marks() {}
        public Marks(Long studentId, Long courseId, Double score, String semester) {
            this.studentId = studentId; this.courseId = courseId; this.score = score;
            this.grade = computeGrade(score); this.semester = semester;
        }
        public static String computeGrade(double s) {
            return s >= 90 ? "A+" : s >= 80 ? "A" : s >= 70 ? "B" : s >= 60 ? "C" : s >= 50 ? "D" : "F";
        }
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public Long getStudentId() { return studentId; }
        public void setStudentId(Long studentId) { this.studentId = studentId; }
        public Long getCourseId() { return courseId; }
        public void setCourseId(Long courseId) { this.courseId = courseId; }
        public Double getScore() { return score; }
        public void setScore(Double score) { this.score = score; this.grade = score != null ? computeGrade(score) : null; }
        public String getGrade() { return grade; }
        public void setGrade(String grade) { this.grade = grade; }
        public String getSemester() { return semester; }
        public void setSemester(String semester) { this.semester = semester; }
    }

    public interface MarksRepository extends JpaRepository<Marks, Long> {
        List<Marks> findByStudentId(Long studentId);
    }

    @Service
    public static class MarksEventListener {
        private final List<String> events = new CopyOnWriteArrayList<>();

        @KafkaListener(topics = "student-events", groupId = "capstone-marks-group")
        public void onStudentEvent(String message) {
            events.add(message);
        }

        public List<String> getEvents() {
            return List.copyOf(events);
        }
    }

    @RestController
    @RequestMapping("/marks")
    @Tag(name = "Marks", description = "Marks Management & Kafka Consumer APIs")
    public static class MarksController {
        private final MarksRepository repo;
        private final MarksEventListener listener;
        public MarksController(MarksRepository repo, MarksEventListener listener) {
            this.repo = repo; this.listener = listener;
        }

        @Operation(summary = "List all marks")
        @GetMapping public List<Marks> getAll() { return repo.findAll(); }

        @Operation(summary = "Get marks for a student")
        @GetMapping("/student/{studentId}") public List<Marks> byStudent(@PathVariable Long studentId) {
            return repo.findByStudentId(studentId);
        }

        @Operation(summary = "Record new marks")
        @PostMapping public ResponseEntity<Marks> create(@Valid @RequestBody Marks marks) {
            marks.setId(null); marks.setGrade(Marks.computeGrade(marks.getScore()));
            return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(marks));
        }

        @Operation(summary = "View consumed Kafka student events")
        @GetMapping("/events") public List<String> events() { return listener.getEvents(); }
    }
}
