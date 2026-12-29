package com.lms.course.dto;

import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record CourseRequest(
    @NotBlank(message = "Course title is required")
    @Size(min = 4, max = 150, message = "Course title must be between 4 and 150 characters")
    String title,

    @NotBlank(message = "Course description is required")
    @Size(min = 10, max = 2000, message = "Course description must be between 10 and 2000 characters")
    String description,

    @Size(max = 60, message = "Category must not exceed 60 characters")
    String category,

    CourseLevel level,

    @DecimalMin(value = "0.0", inclusive = true, message = "Price must be 0")
    @DecimalMax(value = "0.0", message = "All courses are FREE — price must be 0")
    @Digits(integer = 5, fraction = 2, message = "Price can have at most 5 integer digits and 2 decimals")
    BigDecimal price,

    @Size(max = 40, message = "Duration must not exceed 40 characters")
    String duration,

    @Size(max = 120, message = "Instructor name must not exceed 120 characters")
    String instructorName,

    @Size(max = 64, message = "Instructor ID must not exceed 64 characters")
    String instructorId,

    CourseStatus status
) {
}
