package com.wipro.talentnext.resilience.model;

import java.util.List;

public class Models {
    public record Student(Long id, String name, String department, Double gpa) {}
    public record Course(Long id, String code, String title, Integer credits) {}
    public record StudentCourseResponse(
            Student student,
            List<Course> courses,
            String source,
            String circuitBreakerState,
            String message
    ) {}
}
