package com.wipro.talentnext.monolith.student;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record StudentRequest(
        @NotBlank(message = "Roll number is required") String rollNumber,
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Email is required") @Email(message = "Invalid email") String email,
        @NotNull(message = "Year is required") @Min(1) @Max(4) Integer year,
        @NotNull(message = "Department ID is required") Long departmentId
) {
}
