package com.lms.enrollment.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record EnrollmentRequest(
    @NotNull(message = "Course ID is required")
    @Positive(message = "Course ID must be a positive number")
    Long courseId
) {
}
