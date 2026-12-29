package com.wipro.talentnext.reactbackend;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@SpringBootApplication
public class StudentBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentBackendApplication.class, args);
    }

    public record Student(
            Long id,
            @NotBlank String rollNumber,
            @NotBlank String name,
            @NotBlank @Email String email,
            @NotBlank String department,
            @NotNull @Min(1) @Max(4) Integer year,
            @NotNull @DecimalMin("0.0") @DecimalMax("10.0") Double gpa
    ) {}

    @RestController
    @RequestMapping("/api/students")
    @CrossOrigin(origins = {"http://localhost:5173", "http://localhost:4200"})
    public static class StudentController {

        private final Map<Long, Student> store = new ConcurrentHashMap<>();
        private final AtomicLong seq = new AtomicLong(0);

        public StudentController() {
            seed("CS2024001", "Aarav Sharma", "aarav.sharma@university.edu", "Computer Science", 3, 8.9);
            seed("EC2024002", "Diya Patel", "diya.patel@university.edu", "Electronics", 2, 9.1);
            seed("CS2024003", "Rohan Verma", "rohan.verma@university.edu", "Computer Science", 4, 8.4);
            seed("IT2024004", "Ananya Iyer", "ananya.iyer@university.edu", "Information Technology", 1, 9.3);
            seed("ME2024005", "Karthik Reddy", "karthik.reddy@university.edu", "Mechanical", 3, 7.8);
        }

        private void seed(String roll, String name, String email, String dept, int year, double gpa) {
            Long id = seq.incrementAndGet();
            store.put(id, new Student(id, roll, name, email, dept, year, gpa));
        }

        @GetMapping
        public List<Student> list(@RequestParam(required = false) String q) {
            String query = q == null ? "" : q.trim().toLowerCase();
            return store.values().stream()
                    .filter(s -> query.isEmpty()
                            || s.name().toLowerCase().contains(query)
                            || s.rollNumber().toLowerCase().contains(query)
                            || s.department().toLowerCase().contains(query)
                            || s.email().toLowerCase().contains(query))
                    .sorted(Comparator.comparing(Student::id))
                    .toList();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Student> getById(@PathVariable Long id) {
            Student s = store.get(id);
            return s != null ? ResponseEntity.ok(s) : ResponseEntity.notFound().build();
        }

        @PostMapping
        public ResponseEntity<Student> create(@Valid @RequestBody Student req) {
            Long id = seq.incrementAndGet();
            Student created = new Student(id, req.rollNumber(), req.name(), req.email(), req.department(), req.year(), req.gpa());
            store.put(id, created);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Student> update(@PathVariable Long id, @Valid @RequestBody Student req) {
            if (!store.containsKey(id)) {
                return ResponseEntity.notFound().build();
            }
            Student updated = new Student(id, req.rollNumber(), req.name(), req.email(), req.department(), req.year(), req.gpa());
            store.put(id, updated);
            return ResponseEntity.ok(updated);
        }

        @DeleteMapping("/{id}")
        public ResponseEntity<Void> delete(@PathVariable Long id) {
            return store.remove(id) != null ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
        }
    }
}
