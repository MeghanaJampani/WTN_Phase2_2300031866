package com.lms.enrollment.service;

import com.lms.enrollment.dto.EnrollmentResponse;
import com.lms.enrollment.entity.Enrollment;
import com.lms.enrollment.entity.EnrollmentStatus;
import com.lms.enrollment.repository.EnrollmentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepository;

    @InjectMocks
    private EnrollmentService enrollmentService;

    @Test
    void enrollFree_enrollsLoggedInStudentImmediately() {
        when(enrollmentRepository.existsByUserIdAndCourseId(1L, 2L)).thenReturn(false);
        when(enrollmentRepository.save(any(Enrollment.class))).thenAnswer(inv -> {
            Enrollment e = inv.getArgument(0);
            e.setId(10L);
            return e;
        });

        EnrollmentResponse res = enrollmentService.enrollFree(1L, "STUDENT", 2L);

        assertEquals(10L, res.id());
        assertEquals(EnrollmentStatus.ACTIVE, res.status());
        assertEquals("Successfully Enrolled!", res.message());
    }

    @Test
    void enrollFree_preventsDuplicateEnrollment() {
        when(enrollmentRepository.existsByUserIdAndCourseId(1L, 2L)).thenReturn(true);

        ResponseStatusException ex = assertThrows(
            ResponseStatusException.class,
            () -> enrollmentService.enrollFree(1L, "STUDENT", 2L)
        );
        assertEquals(409, ex.getStatusCode().value());
    }

    @Test
    void enrollFree_rejectsNonStudentRole() {
        ResponseStatusException ex = assertThrows(
            ResponseStatusException.class,
            () -> enrollmentService.enrollFree(3L, "INSTRUCTOR", 2L)
        );
        assertEquals(403, ex.getStatusCode().value());
    }

    @Test
    void enrollFree_rejectsUnauthenticatedRequest() {
        ResponseStatusException ex = assertThrows(
            ResponseStatusException.class,
            () -> enrollmentService.enrollFree(null, "STUDENT", 2L)
        );
        assertEquals(401, ex.getStatusCode().value());
    }
}
