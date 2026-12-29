package com.wipro.talentnext.capstone.student;

import com.wipro.talentnext.capstone.student.StudentServiceApplication.CourseClient;
import com.wipro.talentnext.capstone.student.StudentServiceApplication.CourseDto;
import com.wipro.talentnext.capstone.student.StudentServiceApplication.Student;
import com.wipro.talentnext.capstone.student.StudentServiceApplication.StudentIntegrationService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.contains;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentIntegrationTest {
    @Mock private CourseClient courseClient;
    @Mock private KafkaTemplate<String, String> kafkaTemplate;

    @Test void fetchesCoursesAndPublishesKafkaEvent() {
        when(courseClient.getAllCourses()).thenReturn(List.of(new CourseDto(1L, "CS301", "Spring Boot", 4, "Prof. Arjun")));
        StudentIntegrationService service = new StudentIntegrationService(courseClient, kafkaTemplate, new ObjectMapper());

        assertEquals(1, service.fetchCoursesSafely().size());
        service.publishRegistered(new Student("CS2024100", "Kavya", "kavya@uni.edu", "CSE", 2));
        verify(kafkaTemplate).send(eq("student-events"), eq("CS2024100"), contains("Kavya"));
    }

    @Test void fallbackReturnsSafeDefaultCourse() {
        StudentIntegrationService service = new StudentIntegrationService(courseClient, kafkaTemplate, new ObjectMapper());
        List<CourseDto> fallback = service.courseFallback(new RuntimeException("Down"));
        assertEquals("CACHE-001", fallback.get(0).courseCode());
    }
}
