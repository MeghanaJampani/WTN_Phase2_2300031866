package com.wipro.talentnext.course;

import com.wipro.talentnext.course.entity.Course;
import com.wipro.talentnext.course.exception.CourseNotFoundException;
import com.wipro.talentnext.course.repository.CourseRepository;
import com.wipro.talentnext.course.service.CourseService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository repository;

    @InjectMocks
    private CourseService service;

    @Test
    void findByIdReturnsCourse() {
        Course c = new Course("CS301", "Spring Boot", 4, "Prof. Arjun");
        when(repository.findById(1L)).thenReturn(Optional.of(c));
        assertEquals("CS301", service.findById(1L).getCourseCode());
    }

    @Test
    void findByIdThrowsWhenMissing() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(CourseNotFoundException.class, () -> service.findById(99L));
    }
}
