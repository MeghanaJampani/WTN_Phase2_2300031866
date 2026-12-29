package com.lms.course.dto;

import com.lms.course.entity.Course;
import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;

import java.math.BigDecimal;

public final class CourseMapper {

    private CourseMapper() {
    }

    public static Course toEntity(CourseRequest request) {
        Course course = new Course();
        applyRequest(course, request);
        return course;
    }

    public static void applyRequest(Course course, CourseRequest request) {
        course.setTitle(request.title().trim());
        course.setDescription(request.description().trim());
        course.setCategory(
            request.category() != null && !request.category().isBlank()
                ? request.category().trim()
                : (course.getCategory() != null && !course.getCategory().isBlank()
                    ? course.getCategory()
                    : "General")
        );
        course.setLevel(
            request.level() != null
                ? request.level()
                : (course.getLevel() != null ? course.getLevel() : CourseLevel.BEGINNER)
        );
        // All courses are FREE for students — always store 0.00
        course.setPrice(BigDecimal.ZERO);
        course.setDuration(
            request.duration() != null && !request.duration().isBlank()
                ? request.duration().trim()
                : (course.getDuration() != null && !course.getDuration().isBlank()
                    ? course.getDuration()
                    : "Self-paced")
        );
        course.setInstructorName(
            request.instructorName() != null && !request.instructorName().isBlank()
                ? request.instructorName().trim()
                : (course.getInstructorName() != null && !course.getInstructorName().isBlank()
                    ? course.getInstructorName()
                    : "LearnSphere Faculty")
        );
        if (request.instructorId() != null) {
            course.setInstructorId(request.instructorId().trim().isEmpty() ? null : request.instructorId().trim());
        }
        course.setStatus(
            request.status() != null
                ? request.status()
                : (course.getStatus() != null ? course.getStatus() : CourseStatus.DRAFT)
        );
    }

    public static CourseResponse toResponse(Course course) {
        return new CourseResponse(
            course.getId(),
            course.getTitle(),
            course.getDescription(),
            course.getCategory(),
            course.getLevel(),
            course.getPrice(),
            course.getDuration(),
            course.getInstructorName(),
            course.getInstructorId(),
            course.getStatus(),
            course.getEnrolledCount(),
            course.getRating(),
            course.getCreatedAt(),
            course.getUpdatedAt()
        );
    }
}
