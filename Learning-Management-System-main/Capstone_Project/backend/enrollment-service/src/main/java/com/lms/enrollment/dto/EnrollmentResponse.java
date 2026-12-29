package com.lms.enrollment.dto;

import com.lms.enrollment.entity.EnrollmentStatus;

import java.time.Instant;

public record EnrollmentResponse(
    Long id,
    Long userId,
    Long courseId,
    EnrollmentStatus status,
    String message,
    Instant enrolledAt,
    Instant completedAt,
    Instant lastAccessedAt
) {
}
