package com.wipro.talentnext.resilience;

import com.wipro.talentnext.resilience.model.Models.StudentCourseResponse;
import com.wipro.talentnext.resilience.service.StudentResilienceService;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
class CircuitBreakerStateTest {

    @Autowired
    private StudentResilienceService service;

    @Autowired
    private CircuitBreakerRegistry registry;

    @BeforeEach
    void resetBreaker() {
        registry.circuitBreaker(StudentResilienceService.CB_NAME).reset();
    }

    @Test
    void demonstratesClosedToOpenToHalfOpenToClosedTransitionsAndFallback() {
        CircuitBreaker cb = registry.circuitBreaker(StudentResilienceService.CB_NAME);

        // 1. Initial state is CLOSED and live call succeeds
        assertEquals(CircuitBreaker.State.CLOSED, cb.getState());
        StudentCourseResponse live = service.getStudentWithCourses(1L, false);
        assertEquals("COURSE-SERVICE (LIVE)", live.source());

        // 2. Simulate failures until slidingWindowSize=4 & failureRate >= 50% opens breaker
        for (int i = 0; i < 3; i++) {
            StudentCourseResponse fallback = service.getStudentWithCourses(1L, true);
            assertEquals("FALLBACK-CACHE", fallback.source());
        }
        assertEquals(CircuitBreaker.State.OPEN, cb.getState());

        // 3. While OPEN, even a normal request short-circuits to fallback
        StudentCourseResponse openFallback = service.getStudentWithCourses(1L, false);
        assertEquals("FALLBACK-CACHE", openFallback.source());

        // 4. Transition to HALF_OPEN and send 2 successful probe calls -> returns to CLOSED
        cb.transitionToHalfOpenState();
        assertEquals(CircuitBreaker.State.HALF_OPEN, cb.getState());
        service.getStudentWithCourses(1L, false);
        service.getStudentWithCourses(1L, false);
        assertEquals(CircuitBreaker.State.CLOSED, cb.getState());
    }
}
