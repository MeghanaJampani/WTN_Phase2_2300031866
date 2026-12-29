package com.wipro.talentnext.testing.repository;

import com.wipro.talentnext.testing.model.Student;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class StudentRepository {

    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(0);

    public StudentRepository() {
        save(new Student(null, "Aarav Sharma", "aarav@university.edu", "Computer Science", 8.9));
        save(new Student(null, "Diya Patel", "diya@university.edu", "Electronics", 9.2));
        save(new Student(null, "Rohan Verma", "rohan@university.edu", "Information Technology", 7.8));
    }

    public List<Student> findAll() {
        return new ArrayList<>(store.values());
    }

    public Optional<Student> findById(Long id) {
        return Optional.ofNullable(store.get(id));
    }

    public boolean existsByEmailIgnoreCase(String email) {
        return store.values().stream()
                .anyMatch(s -> s.getEmail() != null && s.getEmail().equalsIgnoreCase(email));
    }

    public Student save(Student student) {
        if (student.getId() == null) {
            student.setId(idSequence.incrementAndGet());
        }
        store.put(student.getId(), student);
        return student;
    }

    public boolean deleteById(Long id) {
        return store.remove(id) != null;
    }
}
