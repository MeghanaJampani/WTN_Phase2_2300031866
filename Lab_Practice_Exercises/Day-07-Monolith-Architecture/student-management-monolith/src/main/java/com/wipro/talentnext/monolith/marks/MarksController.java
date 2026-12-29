package com.wipro.talentnext.monolith.marks;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService service;

    public MarksController(MarksService service) {
        this.service = service;
    }

    @GetMapping
    public List<Marks> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Marks getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Marks> getByStudent(@PathVariable Long studentId) {
        return service.findByStudent(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Marks> getByCourse(@PathVariable Long courseId) {
        return service.findByCourse(courseId);
    }

    @PostMapping
    public ResponseEntity<Marks> create(@Valid @RequestBody MarksRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    @PutMapping("/{id}")
    public Marks update(@PathVariable Long id, @Valid @RequestBody MarksRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
