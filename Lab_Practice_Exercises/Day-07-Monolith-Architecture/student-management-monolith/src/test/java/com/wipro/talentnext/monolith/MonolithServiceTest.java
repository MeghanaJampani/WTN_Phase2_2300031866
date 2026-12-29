package com.wipro.talentnext.monolith;

import com.wipro.talentnext.monolith.course.Course;
import com.wipro.talentnext.monolith.course.CourseService;
import com.wipro.talentnext.monolith.department.Department;
import com.wipro.talentnext.monolith.department.DepartmentService;
import com.wipro.talentnext.monolith.exception.ResourceNotFoundException;
import com.wipro.talentnext.monolith.marks.Marks;
import com.wipro.talentnext.monolith.marks.MarksRepository;
import com.wipro.talentnext.monolith.marks.MarksRequest;
import com.wipro.talentnext.monolith.marks.MarksService;
import com.wipro.talentnext.monolith.student.Student;
import com.wipro.talentnext.monolith.student.StudentRepository;
import com.wipro.talentnext.monolith.student.StudentRequest;
import com.wipro.talentnext.monolith.student.StudentService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MonolithServiceTest {

    @Mock
    private StudentRepository studentRepository;
    @Mock
    private DepartmentService departmentService;
    @Mock
    private CourseService courseService;
    @Mock
    private MarksRepository marksRepository;

    @Test
    void studentCreationLinksDepartment() {
        StudentService studentService = new StudentService(studentRepository, departmentService, courseService);
        Department cse = new Department("CSE", "Computer Science", "Dr. Rao");
        StudentRequest req = new StudentRequest("CS2024010", "Sneha", "sneha@uni.edu", 2, 1L);

        when(studentRepository.existsByEmailIgnoreCase(req.email())).thenReturn(false);
        when(studentRepository.existsByRollNumberIgnoreCase(req.rollNumber())).thenReturn(false);
        when(departmentService.findById(1L)).thenReturn(cse);
        when(studentRepository.save(any(Student.class))).thenAnswer(inv -> inv.getArgument(0));

        Student saved = studentService.create(req);
        assertEquals("CSE", saved.getDepartment().getCode());
    }

    @Test
    void enrollCourseAssociatesStudentAndCourse() {
        StudentService studentService = new StudentService(studentRepository, departmentService, courseService);
        Department cse = new Department("CSE", "Computer Science", "Dr. Rao");
        Student student = new Student("CS1", "Aarav", "aarav@uni.edu", 3, cse);
        Course course = new Course("CS301", "Spring Boot", 4, "Prof. Arjun");

        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(courseService.findById(10L)).thenReturn(course);
        when(studentRepository.save(student)).thenReturn(student);

        Student result = studentService.enrollCourse(1L, 10L);
        assertEquals(1, result.getCourses().size());
    }

    @Test
    void marksCreationComputesGradeAutomatically() {
        StudentService studentService = new StudentService(studentRepository, departmentService, courseService);
        MarksService marksService = new MarksService(marksRepository, studentService, courseService);

        Department cse = new Department("CSE", "Computer Science", "Dr. Rao");
        Student student = new Student("CS1", "Aarav", "aarav@uni.edu", 3, cse);
        Course course = new Course("CS301", "Spring Boot", 4, "Prof. Arjun");

        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(courseService.findById(2L)).thenReturn(course);
        when(marksRepository.save(any(Marks.class))).thenAnswer(inv -> inv.getArgument(0));

        Marks saved = marksService.create(new MarksRequest(1L, 2L, 94.0, "SEM-5"));
        assertEquals("A+", saved.getGrade());
    }

    @Test
    void missingStudentThrowsResourceNotFoundException() {
        StudentService studentService = new StudentService(studentRepository, departmentService, courseService);
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> studentService.findById(99L));
    }
}
