package com.wipro.talentnext.monolith.student;

import com.wipro.talentnext.monolith.course.Course;
import com.wipro.talentnext.monolith.course.CourseService;
import com.wipro.talentnext.monolith.department.Department;
import com.wipro.talentnext.monolith.department.DepartmentService;
import com.wipro.talentnext.monolith.exception.DuplicateResourceException;
import com.wipro.talentnext.monolith.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentService departmentService;
    private final CourseService courseService;

    public StudentService(StudentRepository studentRepository,
                          DepartmentService departmentService,
                          CourseService courseService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
        this.courseService = courseService;
    }

    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    public Student findById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
    }

    public List<Student> findByDepartment(Long departmentId) {
        return studentRepository.findByDepartmentId(departmentId);
    }

    @Transactional
    public Student create(StudentRequest req) {
        if (studentRepository.existsByEmailIgnoreCase(req.email())) {
            throw new DuplicateResourceException("Email already exists: " + req.email());
        }
        if (studentRepository.existsByRollNumberIgnoreCase(req.rollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + req.rollNumber());
        }
        Department department = departmentService.findById(req.departmentId());
        Student student = new Student(req.rollNumber(), req.name(), req.email(), req.year(), department);
        return studentRepository.save(student);
    }

    @Transactional
    public Student update(Long id, StudentRequest req) {
        Student existing = findById(id);
        Department department = departmentService.findById(req.departmentId());
        existing.setRollNumber(req.rollNumber());
        existing.setName(req.name());
        existing.setEmail(req.email());
        existing.setYear(req.year());
        existing.setDepartment(department);
        return studentRepository.save(existing);
    }

    @Transactional
    public Student enrollCourse(Long studentId, Long courseId) {
        Student student = findById(studentId);
        Course course = courseService.findById(courseId);
        student.enroll(course);
        return studentRepository.save(student);
    }

    @Transactional
    public void delete(Long id) {
        Student existing = findById(id);
        studentRepository.delete(existing);
    }
}
