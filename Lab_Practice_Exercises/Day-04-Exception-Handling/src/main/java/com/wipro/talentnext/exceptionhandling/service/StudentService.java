package com.wipro.talentnext.exceptionhandling.service;

import com.wipro.talentnext.exceptionhandling.dto.StudentRequest;
import com.wipro.talentnext.exceptionhandling.entity.Student;
import com.wipro.talentnext.exceptionhandling.exception.BusinessRuleViolationException;
import com.wipro.talentnext.exceptionhandling.exception.DuplicateResourceException;
import com.wipro.talentnext.exceptionhandling.exception.StudentNotFoundException;
import com.wipro.talentnext.exceptionhandling.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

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

    public Student findById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    @Transactional
    public Student create(StudentRequest request) {
        if (studentRepository.existsByEmailIgnoreCase(request.email())) {
            throw new DuplicateResourceException("A student with email already exists: " + request.email());
        }
        if (studentRepository.existsByRollNumberIgnoreCase(request.rollNumber())) {
            throw new DuplicateResourceException("A student with roll number already exists: " + request.rollNumber());
        }
        if (request.year() == 1 && request.gpa() == 10.0) {
            throw new BusinessRuleViolationException("First-year provisional records cannot be initialized with a 10.0 GPA");
        }
        Student student = new Student(
                null,
                request.rollNumber(),
                request.name(),
                request.email(),
                request.department(),
                request.year(),
                request.gpa()
        );
        return studentRepository.save(student);
    }

    @Transactional
    public Student update(Long id, StudentRequest request) {
        Student existing = findById(id);
        existing.setRollNumber(request.rollNumber());
        existing.setName(request.name());
        existing.setEmail(request.email());
        existing.setDepartment(request.department());
        existing.setYear(request.year());
        existing.setGpa(request.gpa());
        return studentRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        Student existing = findById(id);
        studentRepository.delete(existing);
    }
}
