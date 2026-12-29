package com.wipro.talentnext.testing.service;

import com.wipro.talentnext.testing.exception.DuplicateEmailException;
import com.wipro.talentnext.testing.exception.StudentNotFoundException;
import com.wipro.talentnext.testing.model.Student;
import com.wipro.talentnext.testing.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public Student createStudent(Student student) {
        if (studentRepository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new DuplicateEmailException(student.getEmail());
        }
        student.setId(null);
        student.setEmail(student.getEmail().trim().toLowerCase());
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail().trim().toLowerCase());
        existing.setDepartment(updated.getDepartment());
        existing.setGpa(updated.getGpa());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.deleteById(id)) {
            throw new StudentNotFoundException(id);
        }
    }
}
