package com.wipro.talentnext.openapi.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(name = "StudentResponse", description = "Response payload representing a stored student record")
public record StudentResponse(

        @Schema(description = "Auto-generated unique student identifier", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
        Long id,

        @Schema(description = "Unique university roll number", example = "CS2024001")
        String rollNumber,

        @Schema(description = "Full name of the student", example = "Aarav Sharma")
        String name,

        @Schema(description = "Unique institutional email address", example = "aarav.sharma@university.edu")
        String email,

        @Schema(description = "Academic department name", example = "Computer Science")
        String department,

        @Schema(description = "Current academic year (1 to 4)", example = "3")
        Integer year,

        @Schema(description = "Cumulative GPA on a 10-point scale", example = "8.9")
        Double gpa
) {
}
