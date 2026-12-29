package com.wipro.talentnext.kafkastudent.event;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.time.Instant;

public class StudentEvents {
    public record StudentRegistrationRequest(
            @NotBlank String rollNumber,
            @NotBlank String name,
            @NotBlank @Email String email,
            @NotBlank String department
    ) {}

    public record StudentEvent(
            String eventId,
            String eventType,
            String rollNumber,
            String name,
            String email,
            String department,
            Instant timestamp
    ) {}
}
