package com.lms.enrollment.controller;

import com.lms.enrollment.dto.EnrollmentRequest;
import com.lms.enrollment.dto.EnrollmentResponse;
import com.lms.enrollment.service.EnrollmentService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enrollments")
@Validated
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    /**
     * FREE instant enrollment — NO payment required.
     * Expects authenticated user headers (X-User-Id, X-User-Role) injected by Auth/API Gateway.
     */
    @PostMapping
    public ResponseEntity<EnrollmentResponse> enroll(
        @RequestHeader("X-User-Id") Long userId,
        @RequestHeader("X-User-Role") String userRole,
        @Valid @RequestBody EnrollmentRequest request
    ) {
        EnrollmentResponse response = enrollmentService.enrollFree(userId, userRole, request.courseId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/my")
    public ResponseEntity<List<EnrollmentResponse>> getMyEnrollments(
        @RequestHeader("X-User-Id") Long userId
    ) {
        return ResponseEntity.ok(enrollmentService.getMyEnrollments(userId));
    }

    @GetMapping("/check/{courseId}")
    public ResponseEntity<Map<String, Boolean>> checkEnrollment(
        @RequestHeader("X-User-Id") Long userId,
        @PathVariable @Positive Long courseId
    ) {
        boolean enrolled = enrollmentService.isEnrolled(userId, courseId);
        return ResponseEntity.ok(Map.of("enrolled", enrolled));
    }

    @DeleteMapping("/{courseId}")
    public ResponseEntity<Void> dropEnrollment(
        @RequestHeader("X-User-Id") Long userId,
        @PathVariable @Positive Long courseId
    ) {
        enrollmentService.dropEnrollment(userId, courseId);
        return ResponseEntity.noContent().build();
    }
}
