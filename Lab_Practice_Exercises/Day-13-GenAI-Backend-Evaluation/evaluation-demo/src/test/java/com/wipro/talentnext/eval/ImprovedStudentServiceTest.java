package com.wipro.talentnext.eval;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ImprovedStudentServiceTest {

    @Test
    void registersAndFindsNormalizedStudent() {
        ImprovedStudentService svc = new ImprovedStudentService();
        var s = svc.register("cs2024001", "Aarav Sharma", "  AARAV@UNI.EDU ", "CSE", 8.9);
        assertEquals("CS2024001", s.rollNumber());
        assertEquals("aarav@uni.edu", s.email());
        assertEquals("Aarav Sharma", svc.findById(s.id()).name());
    }

    @Test
    void rejectsDuplicateEmailInvalidGpaAndMissingId() {
        ImprovedStudentService svc = new ImprovedStudentService();
        svc.register("CS1", "Aarav", "aarav@uni.edu", "CSE", 8.5);

        assertThrows(ImprovedStudentService.DuplicateEmailException.class,
                () -> svc.register("CS2", "Clone", "AARAV@UNI.EDU", "CSE", 8.0));
        assertThrows(IllegalArgumentException.class,
                () -> svc.register("CS3", "Invalid", "inv@uni.edu", "CSE", 11.0));
        assertThrows(ImprovedStudentService.StudentNotFoundException.class,
                () -> svc.findById(999L));
    }
}
