package com.wipro.talentnext.openapi.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Schema(name = "StudentRequest", description = "Request payload for creating or updating a student record")
public record StudentRequest(

        @Schema(
                description = "Unique university roll number (format: 2-4 uppercase letters + 7 digits)",
                example = "CS2024006",
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Roll number is required")
        @Pattern(regexp = "^[A-Z]{2,4}\\d{7}$", message = "Roll number must match format like CS2024006")
        String rollNumber,

        @Schema(
                description = "Full name of the student",
                example = "Sneha Nair",
                minLength = 2,
                maxLength = 100,
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Name is required")
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
        String name,

        @Schema(
                description = "Unique institutional email address",
                example = "sneha.nair@university.edu",
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        String email,

        @Schema(
                description = "Academic department name",
                example = "Data Science",
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotBlank(message = "Department is required")
        @Size(min = 2, max = 60, message = "Department must be between 2 and 60 characters")
        String department,

        @Schema(
                description = "Current year of study (1 to 4)",
                example = "2",
                minimum = "1",
                maximum = "4",
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotNull(message = "Year is required")
        @Min(value = 1, message = "Year must be between 1 and 4")
        @Max(value = 4, message = "Year must be between 1 and 4")
        Integer year,

        @Schema(
                description = "Cumulative Grade Point Average on a 10-point scale",
                example = "9.1",
                minimum = "0.0",
                maximum = "10.0",
                requiredMode = Schema.RequiredMode.REQUIRED
        )
        @NotNull(message = "GPA is required")
        @DecimalMin(value = "0.0", message = "GPA cannot be negative")
        @DecimalMax(value = "10.0", message = "GPA cannot exceed 10.0")
        Double gpa
) {
}
