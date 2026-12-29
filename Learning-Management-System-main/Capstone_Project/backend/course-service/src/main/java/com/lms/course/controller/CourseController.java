package com.lms.course.controller;

import com.lms.course.dto.CourseRequest;
import com.lms.course.dto.CourseResponse;
import com.lms.course.dto.CourseStatsResponse;
import com.lms.course.dto.CourseStatusRequest;
import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;
import com.lms.course.service.CourseService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.math.BigDecimal;
import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@Validated
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @PostMapping
    public ResponseEntity<CourseResponse> createCourse(@Valid @RequestBody CourseRequest request) {
        CourseResponse created = courseService.createCourse(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
            .path("/{id}")
            .buildAndExpand(created.id())
            .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @GetMapping
    public ResponseEntity<List<CourseResponse>> getAllCourses(
        @RequestParam(required = false) String search,
        @RequestParam(required = false) String category,
        @RequestParam(required = false) CourseLevel level,
        @RequestParam(required = false) CourseStatus status,
        @RequestParam(required = false) BigDecimal minPrice,
        @RequestParam(required = false) BigDecimal maxPrice,
        @RequestParam(defaultValue = "createdAt") String sortBy,
        @RequestParam(defaultValue = "desc") String sortDir
    ) {
        List<CourseResponse> courses = courseService.getAllCourses(
            search, category, level, status, minPrice, maxPrice, sortBy, sortDir
        );
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/stats")
    public ResponseEntity<CourseStatsResponse> getCourseStats() {
        return ResponseEntity.ok(courseService.getCourseStats());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseResponse> getCourseById(
        @PathVariable @Positive(message = "Course id must be a positive number") Long id
    ) {
        return ResponseEntity.ok(courseService.getCourseById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CourseResponse> updateCourse(
        @PathVariable @Positive(message = "Course id must be a positive number") Long id,
        @Valid @RequestBody CourseRequest request
    ) {
        return ResponseEntity.ok(courseService.updateCourse(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<CourseResponse> updateCourseStatus(
        @PathVariable @Positive(message = "Course id must be a positive number") Long id,
        @Valid @RequestBody CourseStatusRequest request
    ) {
        return ResponseEntity.ok(courseService.updateCourseStatus(id, request.status()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(
        @PathVariable @Positive(message = "Course id must be a positive number") Long id
    ) {
        courseService.deleteCourse(id);
        return ResponseEntity.noContent().build();
    }
}
