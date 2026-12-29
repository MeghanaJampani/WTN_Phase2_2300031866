package com.wipro.talentnext.marks.controller;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.service.MarksService;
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
@RequestMapping("/marks")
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
        return service.findByStudentId(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Marks> getByCourse(@PathVariable Long courseId) {
        return service.findByCourseId(courseId);
    }

    @PostMapping
    public ResponseEntity<Marks> create(@Valid @RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(marks));
    }

    @PutMapping("/{id}")
    public Marks update(@PathVariable Long id, @Valid @RequestBody Marks marks) {
        return service.update(id, marks);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
