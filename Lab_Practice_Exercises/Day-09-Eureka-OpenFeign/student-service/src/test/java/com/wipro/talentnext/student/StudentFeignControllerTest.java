package com.wipro.talentnext.student;

import com.wipro.talentnext.student.client.CourseClient;
import com.wipro.talentnext.student.controller.StudentController;
import com.wipro.talentnext.student.dto.StudentDtos.CourseDto;
import com.wipro.talentnext.student.dto.StudentDtos.StudentWithCoursesResponse;
import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentFeignControllerTest {

    @Mock
    private StudentRepository repository;

    @Mock
    private CourseClient courseClient;

    @InjectMocks
    private StudentController controller;

    @Test
    void getStudentWithCoursesCallsCourseServiceViaFeign() {
        Student student = new Student("CS2024001", "Aarav", "aarav@uni.edu", "CSE", 3);
        student.setId(1L);
        List<CourseDto> courses = List.of(new CourseDto(1L, "CS301", "Spring Boot", 4, "Prof. Arjun"));

        when(repository.findById(1L)).thenReturn(Optional.of(student));
        when(courseClient.getAllCourses()).thenReturn(courses);

        ResponseEntity<?> response = controller.getStudentWithCourses(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        StudentWithCoursesResponse body = assertInstanceOf(StudentWithCoursesResponse.class, response.getBody());
        assertEquals(1, body.availableCourses().size());
        verify(courseClient).getAllCourses();
    }
}
