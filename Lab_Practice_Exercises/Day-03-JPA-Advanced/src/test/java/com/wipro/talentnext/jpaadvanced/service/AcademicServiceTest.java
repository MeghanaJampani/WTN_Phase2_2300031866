package com.wipro.talentnext.jpaadvanced.service;

import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.DepartmentSummaryDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.PageResponse;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.StudentResponse;
import com.wipro.talentnext.jpaadvanced.entity.Course;
import com.wipro.talentnext.jpaadvanced.entity.Department;
import com.wipro.talentnext.jpaadvanced.entity.Student;
import com.wipro.talentnext.jpaadvanced.repository.CourseRepository;
import com.wipro.talentnext.jpaadvanced.repository.DepartmentRepository;
import com.wipro.talentnext.jpaadvanced.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AcademicServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private DepartmentRepository departmentRepository;

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private AcademicService academicService;

    @Test
    void getStudentsPagedMapsEntitiesToDtos() {
        Department cse = new Department("CSE", "Computer Science");
        Student student = new Student("CSE001", "Aarav Sharma", "aarav@uni.edu", 8.9, cse);
        Page<Student> page = new PageImpl<>(List.of(student));
        when(studentRepository.findStudentsPaged(eq("CSE"), any(Pageable.class))).thenReturn(page);

        PageResponse<StudentResponse> response = academicService.getStudentsPaged("CSE", 0, 5, "gpa", "desc");

        assertEquals(1, response.content().size());
        assertEquals("CSE", response.content().get(0).departmentCode());
        assertEquals(1L, response.totalElements());
    }

    @Test
    void enrollInCourseLinksStudentAndCourse() {
        Department cse = new Department("CSE", "Computer Science");
        Student student = new Student("CSE001", "Aarav", "aarav@uni.edu", 8.9, cse);
        Course course = new Course("CS301", "Spring Boot", 4);

        when(studentRepository.findDetailedById(1L)).thenReturn(Optional.of(student));
        when(courseRepository.findById(2L)).thenReturn(Optional.of(course));
        when(studentRepository.save(student)).thenReturn(student);

        StudentResponse result = academicService.enrollInCourse(1L, 2L);

        assertEquals(1, result.enrolledCourses().size());
        assertTrue(result.enrolledCourses().get(0).contains("CS301"));
    }

    @Test
    void getDepartmentSummariesDelegatesToProjectionQuery() {
        List<DepartmentSummaryDto> expected = List.of(
                new DepartmentSummaryDto("CSE", "Computer Science", 2L, 8.65)
        );
        when(studentRepository.fetchDepartmentSummaries()).thenReturn(expected);

        List<DepartmentSummaryDto> actual = academicService.getDepartmentSummaries();

        assertEquals(1, actual.size());
        assertEquals(8.65, actual.get(0).averageGpa());
    }

    @Test
    void applyGpaBonusNormalizesDepartmentCode() {
        when(studentRepository.applyGpaBonusByDepartment("CSE", 0.25)).thenReturn(2);

        int count = academicService.applyGpaBonus("cse", 0.25);

        assertEquals(2, count);
        verify(studentRepository).applyGpaBonusByDepartment("CSE", 0.25);
    }
}
