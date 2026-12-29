package com.wipro.talentnext.exceptionhandling.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record StudentRequest(
        @NotBlank(message = "Roll number is required")
        @Pattern(regexp = "^[A-Z]{2,4}\\d{4}\\d{3}$", message = "Roll number must match format like CS2024001")
        String rollNumber,

        @NotBlank(message = "Name is required")
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Please provide a valid email address")
        String email,

        @NotBlank(message = "Department is required")
        @Size(min = 2, max = 60, message = "Department must be between 2 and 60 characters")
        String department,

        @NotNull(message = "Academic year is required")
        @Min(value = 1, message = "Year must be between 1 and 4")
        @Max(value = 4, message = "Year must be between 1 and 4")
        Integer year,

        @NotNull(message = "GPA is required")
        @DecimalMin(value = "0.0", message = "GPA cannot be less than 0.0")
        @DecimalMax(value = "10.0", message = "GPA cannot exceed 10.0")
        Double gpa
) {
}
