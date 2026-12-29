package com.lms.enrollment.service;

import com.lms.enrollment.dto.EnrollmentResponse;
import com.lms.enrollment.entity.Enrollment;
import com.lms.enrollment.entity.EnrollmentStatus;
import com.lms.enrollment.repository.EnrollmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository) {
        this.enrollmentRepository = enrollmentRepository;
    }

    /**
     * Immediately enrolls a logged-in student into a FREE course.
     * Prevents duplicate enrollments and requires NO payment.
     */
    @Transactional
    public EnrollmentResponse enrollFree(Long userId, String userRole, Long courseId) {
        if (userId == null || userId <= 0) {
            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please log in to enroll in this course."
            );
        }
        if (userRole == null || !userRole.equalsIgnoreCase("STUDENT")) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Only logged-in students can enroll in courses."
            );
        }
        if (enrollmentRepository.existsByUserIdAndCourseId(userId, courseId)) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "You are already enrolled in this course."
            );
        }

        Enrollment saved = enrollmentRepository.save(new Enrollment(userId, courseId));
        return toResponse(saved, "Successfully Enrolled!");
    }

    public List<EnrollmentResponse> getMyEnrollments(Long userId) {
        if (userId == null || userId <= 0) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please log in first.");
        }
        return enrollmentRepository.findByUserIdOrderByEnrolledAtDesc(userId)
            .stream()
            .filter(e -> e.getStatus() != EnrollmentStatus.DROPPED)
            .map(e -> toResponse(e, null))
            .toList();
    }

    public boolean isEnrolled(Long userId, Long courseId) {
        if (userId == null || userId <= 0) {
            return false;
        }
        return enrollmentRepository.existsByUserIdAndCourseId(userId, courseId);
    }

    @Transactional
    public void dropEnrollment(Long userId, Long courseId) {
        Enrollment existing = enrollmentRepository.findByUserIdAndCourseId(userId, courseId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Enrollment not found for this course."
            ));
        enrollmentRepository.delete(existing);
    }

    private EnrollmentResponse toResponse(Enrollment e, String message) {
        return new EnrollmentResponse(
            e.getId(),
            e.getUserId(),
            e.getCourseId(),
            e.getStatus(),
            message,
            e.getEnrolledAt(),
            e.getCompletedAt(),
            e.getLastAccessedAt()
        );
    }
}
