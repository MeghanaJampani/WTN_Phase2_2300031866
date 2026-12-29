package com.wipro.talentnext.resilience.controller;

import com.wipro.talentnext.resilience.model.Models.Student;
import com.wipro.talentnext.resilience.model.Models.StudentCourseResponse;
import com.wipro.talentnext.resilience.service.StudentResilienceService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping
public class StudentResilienceController {

    private final StudentResilienceService service;

    public StudentResilienceController(StudentResilienceService service) {
        this.service = service;
    }

    @GetMapping("/students")
    public List<Student> getStudents() {
        return service.getAllStudents();
    }

    @GetMapping("/students/{id}/courses")
    public StudentCourseResponse getStudentCourses(
            @PathVariable Long id,
            @RequestParam(defaultValue = "false") boolean simulateFailure) {
        return service.getStudentWithCourses(id, simulateFailure);
    }

    @GetMapping("/circuit-breaker/status")
    public Map<String, Object> getCircuitBreakerStatus() {
        return service.getCircuitBreakerMetrics();
    }

    @PostMapping("/circuit-breaker/half-open")
    public Map<String, String> forceHalfOpen() {
        service.transitionToHalfOpen();
        return Map.of("state", service.getCurrentState());
    }

    @PostMapping("/circuit-breaker/reset")
    public Map<String, String> resetCircuitBreaker() {
        service.transitionToReset();
        return Map.of("state", service.getCurrentState());
    }
}
