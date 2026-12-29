package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.exception.StudentNotFoundException;
import com.wipro.talentnext.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll(String department) {
        if (department != null && !department.isBlank()) {
            return repository.findByDepartmentIgnoreCase(department.trim());
        }
        return repository.findAll();
    }

    public Student findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with ID: " + id));
    }

    @Transactional
    public Student create(Student student) {
        if (repository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new IllegalStateException("Email already registered: " + student.getEmail());
        }
        student.setId(null);
        return repository.save(student);
    }

    @Transactional
    public Student update(Long id, Student updated) {
        Student existing = findById(id);
        existing.setRollNumber(updated.getRollNumber());
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(updated.getDepartment());
        existing.setYear(updated.getYear());
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
