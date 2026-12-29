package com.wipro.talentnext.studentrest.service;

import com.wipro.talentnext.studentrest.model.Student;
import com.wipro.talentnext.studentrest.repository.InMemoryStudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class StudentService {

    private final InMemoryStudentRepository studentRepository;

    public StudentService(InMemoryStudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getStudents(String department) {
        if (department != null && !department.isBlank()) {
            return studentRepository.findByDepartment(department.trim());
        }
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public Student createStudent(Student student) {
        student.setId(null);
        return studentRepository.save(student);
    }

    public Optional<Student> updateStudent(Long id, Student updated) {
        return studentRepository.findById(id).map(existing -> {
            existing.setName(updated.getName());
            existing.setEmail(updated.getEmail());
            existing.setDepartment(updated.getDepartment());
            existing.setYear(updated.getYear());
            existing.setGpa(updated.getGpa());
            return studentRepository.save(existing);
        });
    }

    public Optional<Student> patchStudent(Long id, Map<String, Object> updates) {
        return studentRepository.findById(id).map(existing -> {
            if (updates.containsKey("name") && updates.get("name") != null) {
                existing.setName(updates.get("name").toString());
            }
            if (updates.containsKey("email") && updates.get("email") != null) {
                existing.setEmail(updates.get("email").toString());
            }
            if (updates.containsKey("department") && updates.get("department") != null) {
                existing.setDepartment(updates.get("department").toString());
            }
            if (updates.containsKey("year") && updates.get("year") != null) {
                existing.setYear(Integer.parseInt(updates.get("year").toString()));
            }
            if (updates.containsKey("gpa") && updates.get("gpa") != null) {
                existing.setGpa(Double.parseDouble(updates.get("gpa").toString()));
            }
            return studentRepository.save(existing);
        });
    }

    public boolean deleteStudent(Long id) {
        return studentRepository.deleteById(id);
    }
}
