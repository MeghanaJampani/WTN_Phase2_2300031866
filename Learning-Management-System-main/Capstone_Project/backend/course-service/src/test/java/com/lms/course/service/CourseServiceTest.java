package com.lms.course.service;

import com.lms.course.dto.CourseRequest;
import com.lms.course.dto.CourseResponse;
import com.lms.course.dto.CourseStatsResponse;
import com.lms.course.entity.Course;
import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;
import com.lms.course.exception.BadRequestException;
import com.lms.course.exception.DuplicateResourceException;
import com.lms.course.exception.ResourceNotFoundException;
import com.lms.course.repository.CourseRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    private CourseRequest sampleRequest(String title) {
        return new CourseRequest(
            title,
            "Build production-ready REST APIs with Spring Boot, JPA, and MySQL.",
            "Backend",
            CourseLevel.INTERMEDIATE,
            new BigDecimal("49.99"),
            "14 hours",
            "Dr. Priya Nair",
            "usr-instructor-1",
            CourseStatus.PUBLISHED
        );
    }

    @Test
    void createCourse_persistsAndReturnsResponse() {
        CourseRequest request = sampleRequest("Spring Boot Mastery");
        when(courseRepository.existsByTitleIgnoreCase("Spring Boot Mastery")).thenReturn(false);
        when(courseRepository.save(any(Course.class))).thenAnswer(invocation -> {
            Course saved = invocation.getArgument(0);
            saved.setId(1L);
            return saved;
        });

        CourseResponse response = courseService.createCourse(request);

        assertEquals(1L, response.id());
        assertEquals("Spring Boot Mastery", response.title());
        assertEquals(CourseStatus.PUBLISHED, response.status());
        assertEquals(BigDecimal.ZERO, response.price());
    }

    @Test
    void createCourse_throwsConflictOnDuplicateTitle() {
        CourseRequest request = sampleRequest("Spring Boot Mastery");
        when(courseRepository.existsByTitleIgnoreCase("Spring Boot Mastery")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> courseService.createCourse(request));
    }

    @Test
    void getCourseById_throwsNotFoundWhenMissing() {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> courseService.getCourseById(99L));
    }

    @Test
    void updateCourse_updatesFieldsAndReturnsResponse() {
        Course existing = new Course(
            "Old Title",
            "Old description text that is valid.",
            "Backend",
            CourseLevel.BEGINNER,
            new BigDecimal("19.99"),
            "5 hours",
            "Faculty",
            CourseStatus.DRAFT
        );
        existing.setId(1L);

        CourseRequest update = sampleRequest("Updated Spring Boot");
        when(courseRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(courseRepository.existsByTitleIgnoreCaseAndIdNot("Updated Spring Boot", 1L)).thenReturn(false);
        when(courseRepository.save(any(Course.class))).thenAnswer(i -> i.getArgument(0));

        CourseResponse response = courseService.updateCourse(1L, update);

        assertEquals("Updated Spring Boot", response.title());
        assertEquals(CourseLevel.INTERMEDIATE, response.level());
        assertEquals(CourseStatus.PUBLISHED, response.status());
    }

    @Test
    void getAllCourses_rejectsInvalidPriceRange() {
        assertThrows(
            BadRequestException.class,
            () -> courseService.getAllCourses(
                null, null, null, null,
                new BigDecimal("100.00"), new BigDecimal("20.00"),
                "createdAt", "desc"
            )
        );
    }

    @Test
    void deleteCourse_deletesExistingCourse() {
        Course existing = new Course();
        existing.setId(5L);
        when(courseRepository.findById(5L)).thenReturn(Optional.of(existing));

        courseService.deleteCourse(5L);

        verify(courseRepository).delete(existing);
    }

    @Test
    void getCourseStats_aggregatesCorrectly() {
        Course c1 = new Course("A", "Desc A long enough", "Backend", CourseLevel.BEGINNER,
            new BigDecimal("40.00"), "4h", "Inst", CourseStatus.PUBLISHED);
        Course c2 = new Course("B", "Desc B long enough", "Frontend", CourseLevel.INTERMEDIATE,
            new BigDecimal("20.00"), "3h", "Inst", CourseStatus.DRAFT);
        when(courseRepository.findAll()).thenReturn(List.of(c1, c2));

        CourseStatsResponse stats = courseService.getCourseStats();

        assertEquals(2L, stats.totalCourses());
        assertEquals(1L, stats.publishedCourses());
        assertEquals(1L, stats.draftCourses());
        assertEquals(new BigDecimal("30.00"), stats.averagePrice());
        assertEquals(1L, stats.coursesByCategory().get("Backend"));
    }
}
