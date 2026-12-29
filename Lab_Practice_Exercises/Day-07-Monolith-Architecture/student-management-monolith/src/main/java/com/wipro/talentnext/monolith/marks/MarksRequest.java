package com.wipro.talentnext.monolith.marks;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record MarksRequest(
        @NotNull(message = "Student ID is required") Long studentId,
        @NotNull(message = "Course ID is required") Long courseId,
        @NotNull(message = "Score is required")
        @DecimalMin(value = "0.0", message = "Score must be >= 0")
        @DecimalMax(value = "100.0", message = "Score must be <= 100")
        Double score,
        @NotBlank(message = "Semester is required") String semester
) {
}
