package com.lms.course.dto;

import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;

import java.math.BigDecimal;
import java.time.Instant;

public record CourseResponse(
    Long id,
    String title,
    String description,
    String category,
    CourseLevel level,
    BigDecimal price,
    String duration,
    String instructorName,
    String instructorId,
    CourseStatus status,
    Integer enrolledCount,
    BigDecimal rating,
    Instant createdAt,
    Instant updatedAt
) {
}
