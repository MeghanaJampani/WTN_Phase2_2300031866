package com.wipro.talentnext.resilience.service;

import com.wipro.talentnext.resilience.model.Models.Course;
import com.wipro.talentnext.resilience.model.Models.Student;
import com.wipro.talentnext.resilience.model.Models.StudentCourseResponse;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class StudentResilienceService {

    public static final String CB_NAME = "courseServiceCB";
    private static final Logger log = LoggerFactory.getLogger(StudentResilienceService.class);

    private final CourseClientService courseClientService;
    private final CircuitBreakerRegistry circuitBreakerRegistry;
    private final Map<Long, Student> students = new ConcurrentHashMap<>();

    public StudentResilienceService(CourseClientService courseClientService,
                                    CircuitBreakerRegistry circuitBreakerRegistry) {
        this.courseClientService = courseClientService;
        this.circuitBreakerRegistry = circuitBreakerRegistry;
        students.put(1L, new Student(1L, "Aarav Sharma", "Computer Science", 8.9));
        students.put(2L, new Student(2L, "Diya Patel", "Electronics", 9.1));
        students.put(3L, new Student(3L, "Ananya Iyer", "Information Technology", 9.3));
    }

    public List<Student> getAllStudents() {
        return List.copyOf(students.values());
    }

    public StudentCourseResponse getStudentWithCourses(Long studentId, boolean simulateFailure) {
        Student student = students.getOrDefault(studentId, new Student(studentId, "Sample Student", "General", 8.0));
        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker(CB_NAME);
        try {
            List<Course> courses = cb.executeSupplier(() -> courseClientService.fetchCourses(simulateFailure));
            String state = cb.getState().name();
            return new StudentCourseResponse(
                    student,
                    courses,
                    "COURSE-SERVICE (LIVE)",
                    state,
                    "Courses fetched successfully from Course Service."
            );
        } catch (Throwable ex) {
            return courseFallback(studentId, simulateFailure, ex);
        }
    }

    public StudentCourseResponse courseFallback(Long studentId, boolean simulateFailure, Throwable ex) {
        Student student = students.getOrDefault(studentId, new Student(studentId, "Sample Student", "General", 8.0));
        String state = getCurrentState();
        log.warn("[RESILIENCE4J FALLBACK] CB={} state={} reason={}", CB_NAME, state, ex.getMessage());
        List<Course> fallbackCourses = List.of(
                new Course(0L, "CACHE-001", "Cached Default Course Catalog (Course Service Temporarily Unavailable)", 0)
        );
        return new StudentCourseResponse(
                student,
                fallbackCourses,
                "FALLBACK-CACHE",
                state,
                "Fallback activated because Course Service failed or Circuit Breaker is " + state + ": " + ex.getMessage()
        );
    }

    public String getCurrentState() {
        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker(CB_NAME);
        return cb.getState().name();
    }

    public Map<String, Object> getCircuitBreakerMetrics() {
        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker(CB_NAME);
        CircuitBreaker.Metrics m = cb.getMetrics();
        return Map.of(
                "name", cb.getName(),
                "state", cb.getState().name(),
                "failureRate", m.getFailureRate(),
                "numberOfBufferedCalls", m.getNumberOfBufferedCalls(),
                "numberOfFailedCalls", m.getNumberOfFailedCalls(),
                "numberOfSuccessfulCalls", m.getNumberOfSuccessfulCalls(),
                "numberOfNotPermittedCalls", m.getNumberOfNotPermittedCalls()
        );
    }

    public void transitionToReset() {
        circuitBreakerRegistry.circuitBreaker(CB_NAME).reset();
    }

    public void transitionToHalfOpen() {
        circuitBreakerRegistry.circuitBreaker(CB_NAME).transitionToHalfOpenState();
    }
}
