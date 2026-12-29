package com.wipro.talentnext.capstone.course;

import com.wipro.talentnext.capstone.course.CourseServiceApplication.Course;
import com.wipro.talentnext.capstone.course.CourseServiceApplication.CourseController;
import com.wipro.talentnext.capstone.course.CourseServiceApplication.CourseRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseControllerTest {
    @Mock private CourseRepository repo;
    @Test void listsCourses() {
        when(repo.findAll()).thenReturn(List.of(new Course("CS301", "Spring Boot", 4, "Prof. Arjun")));
        CourseController controller = new CourseController(repo);
        assertEquals(1, controller.getAll().size());
    }
}
