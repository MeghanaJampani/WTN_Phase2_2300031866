package com.lms.course.dto;

import com.lms.course.entity.CourseStatus;
import jakarta.validation.constraints.NotNull;

public record CourseStatusRequest(
    @NotNull(message = "Course status is required")
    CourseStatus status
) {
}
