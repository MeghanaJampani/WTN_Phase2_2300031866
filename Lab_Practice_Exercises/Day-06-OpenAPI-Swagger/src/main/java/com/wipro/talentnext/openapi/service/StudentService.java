package com.wipro.talentnext.openapi.service;

import com.wipro.talentnext.openapi.dto.StudentRequest;
import com.wipro.talentnext.openapi.dto.StudentResponse;
import com.wipro.talentnext.openapi.exception.DuplicateStudentException;
import com.wipro.talentnext.openapi.exception.StudentNotFoundException;
import com.wipro.talentnext.openapi.repository.InMemoryStudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final InMemoryStudentRepository repository;

    public StudentService(InMemoryStudentRepository repository) {
        this.repository = repository;
    }

    public List<StudentResponse> getStudents(String department, Double minGpa) {
        return repository.findAll().stream()
                .filter(s -> department == null || department.isBlank()
                        || s.department().equalsIgnoreCase(department.trim()))
                .filter(s -> minGpa == null || s.gpa() >= minGpa)
                .toList();
    }

    public StudentResponse getStudentById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public StudentResponse createStudent(StudentRequest request) {
        if (repository.existsByEmailIgnoreCase(request.email(), null)) {
            throw new DuplicateStudentException("Email already registered: " + request.email());
        }
        if (repository.existsByRollNumberIgnoreCase(request.rollNumber(), null)) {
            throw new DuplicateStudentException("Roll number already registered: " + request.rollNumber());
        }
        return repository.saveNew(
                request.rollNumber(),
                request.name(),
                request.email(),
                request.department(),
                request.year(),
                request.gpa()
        );
    }

    public StudentResponse updateStudent(Long id, StudentRequest request) {
        if (repository.findById(id).isEmpty()) {
            throw new StudentNotFoundException(id);
        }
        if (repository.existsByEmailIgnoreCase(request.email(), id)) {
            throw new DuplicateStudentException("Email already registered: " + request.email());
        }
        if (repository.existsByRollNumberIgnoreCase(request.rollNumber(), id)) {
            throw new DuplicateStudentException("Roll number already registered: " + request.rollNumber());
        }
        return repository.saveExisting(
                id,
                request.rollNumber(),
                request.name(),
                request.email(),
                request.department(),
                request.year(),
                request.gpa()
        );
    }

    public void deleteStudent(Long id) {
        if (!repository.deleteById(id)) {
            throw new StudentNotFoundException(id);
        }
    }
}
