package com.wipro.talentnext.studentjpa.service;

import com.wipro.talentnext.studentjpa.entity.Student;
import com.wipro.talentnext.studentjpa.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    public Optional<Student> findById(Long id) {
        return studentRepository.findById(id);
    }

    public Optional<Student> findByRollNumber(String rollNumber) {
        return studentRepository.findByRollNumber(rollNumber);
    }

    public List<Student> findByDepartment(String department) {
        return studentRepository.findByDepartmentIgnoreCase(department);
    }

    public List<Student> searchByName(String keyword) {
        return studentRepository.findByNameContainingIgnoreCase(keyword);
    }

    public List<Student> findTopPerformers(Double minGpa) {
        return studentRepository.findByGpaGreaterThanEqualOrderByGpaDesc(minGpa);
    }

    @Transactional
    public Student create(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + student.getEmail());
        }
        if (studentRepository.existsByRollNumber(student.getRollNumber())) {
            throw new IllegalArgumentException("Roll number already exists: " + student.getRollNumber());
        }
        return studentRepository.save(student);
    }

    @Transactional
    public Optional<Student> update(Long id, Student updated) {
        return studentRepository.findById(id).map(existing -> {
            existing.setRollNumber(updated.getRollNumber());
            existing.setName(updated.getName());
            existing.setEmail(updated.getEmail());
            existing.setDepartment(updated.getDepartment());
            existing.setYear(updated.getYear());
            existing.setGpa(updated.getGpa());
            return studentRepository.save(existing);
        });
    }

    @Transactional
    public boolean delete(Long id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }
        studentRepository.deleteById(id);
        return true;
    }
}
