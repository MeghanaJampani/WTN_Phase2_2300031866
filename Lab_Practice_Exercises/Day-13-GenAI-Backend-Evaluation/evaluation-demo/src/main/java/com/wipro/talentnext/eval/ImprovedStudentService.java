package com.wipro.talentnext.eval;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Refactored Student Service applying Exercise 4 code-review improvements:
 * constructor injection, immutable DTO records, duplicate checks, and explicit exceptions.
 */
public class ImprovedStudentService {

    public record StudentDto(Long id, String rollNumber, String name, String email, String department, Double gpa) {}

    public static class StudentNotFoundException extends RuntimeException {
        public StudentNotFoundException(Long id) { super("Student not found: " + id); }
    }

    public static class DuplicateEmailException extends RuntimeException {
        public DuplicateEmailException(String email) { super("Email already exists: " + email); }
    }

    private final Map<Long, StudentDto> store = new ConcurrentHashMap<>();
    private final AtomicLong seq = new AtomicLong(0);

    public StudentDto register(String rollNumber, String name, String email, String department, double gpa) {
        if (name == null || name.isBlank()) throw new IllegalArgumentException("Name is required");
        if (gpa < 0.0 || gpa > 10.0) throw new IllegalArgumentException("GPA must be between 0 and 10");
        String normalizedEmail = email.trim().toLowerCase();
        boolean exists = store.values().stream().anyMatch(s -> s.email().equals(normalizedEmail));
        if (exists) throw new DuplicateEmailException(normalizedEmail);
        Long id = seq.incrementAndGet();
        StudentDto dto = new StudentDto(id, rollNumber.trim().toUpperCase(), name.trim(), normalizedEmail, department, gpa);
        store.put(id, dto);
        return dto;
    }

    public StudentDto findById(Long id) {
        return Optional.ofNullable(store.get(id)).orElseThrow(() -> new StudentNotFoundException(id));
    }

    public List<StudentDto> findAll() {
        return List.copyOf(store.values());
    }
}
