package com.wipro.talentnext.openapi.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDateTime;
import java.util.Map;

@Schema(name = "ErrorResponse", description = "Standardized error response returned for failed API requests")
public record ErrorResponse(

        @Schema(description = "Timestamp when the error occurred", example = "2026-12-29T23:00:00")
        LocalDateTime timestamp,

        @Schema(description = "HTTP status code", example = "404")
        int status,

        @Schema(description = "HTTP status reason phrase", example = "Not Found")
        String error,

        @Schema(description = "Human-readable summary of the error", example = "Student not found with ID: 99")
        String message,

        @Schema(description = "Request path that produced the error", example = "/api/students/99")
        String path,

        @Schema(description = "Field-level validation errors, if any")
        Map<String, String> fieldErrors
) {
}
