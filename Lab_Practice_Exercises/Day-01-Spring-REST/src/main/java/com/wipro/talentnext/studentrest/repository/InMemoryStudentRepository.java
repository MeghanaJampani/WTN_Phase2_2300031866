package com.wipro.talentnext.studentrest.repository;

import com.wipro.talentnext.studentrest.model.Student;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class InMemoryStudentRepository {

    private final Map<Long, Student> students = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(0);

    public InMemoryStudentRepository() {
        save(new Student(null, "Aarav Sharma", "aarav.sharma@university.edu", "Computer Science", 3, 8.9));
        save(new Student(null, "Diya Patel", "diya.patel@university.edu", "Electronics", 2, 9.1));
        save(new Student(null, "Rohan Verma", "rohan.verma@university.edu", "Computer Science", 4, 8.4));
        save(new Student(null, "Ananya Iyer", "ananya.iyer@university.edu", "Information Technology", 1, 9.3));
        save(new Student(null, "Karthik Reddy", "karthik.reddy@university.edu", "Mechanical", 3, 7.8));
    }

    public List<Student> findAll() {
        return new ArrayList<>(students.values());
    }

    public List<Student> findByDepartment(String department) {
        return students.values().stream()
                .filter(student -> student.getDepartment() != null
                        && student.getDepartment().equalsIgnoreCase(department))
                .toList();
    }

    public Optional<Student> findById(Long id) {
        return Optional.ofNullable(students.get(id));
    }

    public Student save(Student student) {
        if (student.getId() == null) {
            student.setId(idGenerator.incrementAndGet());
        }
        students.put(student.getId(), student);
        return student;
    }

    public boolean deleteById(Long id) {
        return students.remove(id) != null;
    }

    public boolean existsById(Long id) {
        return students.containsKey(id);
    }
}
