package com.wipro.talentnext.resilience.service;

import com.wipro.talentnext.resilience.model.Models.Course;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Simulates calling the downstream Course Service.
 * When simulateFailure=true, throws a RuntimeException so Resilience4J
 * records failures and transitions CLOSED -> OPEN -> HALF_OPEN -> CLOSED.
 */
@Service
public class CourseClientService {

    public List<Course> fetchCourses(boolean simulateFailure) {
        if (simulateFailure) {
            throw new RuntimeException("Simulated Course Service outage (503 Service Unavailable)");
        }
        return List.of(
                new Course(1L, "CS301", "Spring Boot Microservices", 4),
                new Course(2L, "CS302", "Resilient Distributed Systems", 3),
                new Course(3L, "CS303", "Apache Kafka Event Streaming", 3)
        );
    }
}
