package com.wipro.talentnext.openapi.repository;

import com.wipro.talentnext.openapi.dto.StudentResponse;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class InMemoryStudentRepository {

    private final Map<Long, StudentResponse> students = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(0);

    public InMemoryStudentRepository() {
        saveNew("CS2024001", "Aarav Sharma", "aarav.sharma@university.edu", "Computer Science", 3, 8.9);
        saveNew("EC2024002", "Diya Patel", "diya.patel@university.edu", "Electronics", 2, 9.1);
        saveNew("CS2024003", "Rohan Verma", "rohan.verma@university.edu", "Computer Science", 4, 8.4);
        saveNew("IT2024004", "Ananya Iyer", "ananya.iyer@university.edu", "Information Technology", 1, 9.3);
        saveNew("ME2024005", "Karthik Reddy", "karthik.reddy@university.edu", "Mechanical", 3, 7.8);
    }

    public List<StudentResponse> findAll() {
        return students.values().stream()
                .sorted(Comparator.comparing(StudentResponse::id))
                .toList();
    }

    public Optional<StudentResponse> findById(Long id) {
        return Optional.ofNullable(students.get(id));
    }

    public boolean existsByEmailIgnoreCase(String email, Long excludeId) {
        return students.values().stream()
                .filter(s -> excludeId == null || !s.id().equals(excludeId))
                .anyMatch(s -> s.email().equalsIgnoreCase(email));
    }

    public boolean existsByRollNumberIgnoreCase(String rollNumber, Long excludeId) {
        return students.values().stream()
                .filter(s -> excludeId == null || !s.id().equals(excludeId))
                .anyMatch(s -> s.rollNumber().equalsIgnoreCase(rollNumber));
    }

    public StudentResponse saveNew(String rollNumber, String name, String email, String department, Integer year, Double gpa) {
        Long id = idGenerator.incrementAndGet();
        StudentResponse student = new StudentResponse(id, rollNumber, name, email, department, year, gpa);
        students.put(id, student);
        return student;
    }

    public StudentResponse saveExisting(Long id, String rollNumber, String name, String email, String department, Integer year, Double gpa) {
        StudentResponse updated = new StudentResponse(id, rollNumber, name, email, department, year, gpa);
        students.put(id, updated);
        return updated;
    }

    public boolean deleteById(Long id) {
        return students.remove(id) != null;
    }
}
