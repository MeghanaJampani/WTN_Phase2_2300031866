package com.wipro.talentnext.jpaadvanced.service;

import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.CourseDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.DepartmentDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.DepartmentSummaryDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.PageResponse;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.StudentRequest;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.StudentResponse;
import com.wipro.talentnext.jpaadvanced.entity.Course;
import com.wipro.talentnext.jpaadvanced.entity.Department;
import com.wipro.talentnext.jpaadvanced.entity.Student;
import com.wipro.talentnext.jpaadvanced.entity.StudentProfile;
import com.wipro.talentnext.jpaadvanced.repository.CourseRepository;
import com.wipro.talentnext.jpaadvanced.repository.DepartmentRepository;
import com.wipro.talentnext.jpaadvanced.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class AcademicService {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    public AcademicService(StudentRepository studentRepository,
                           DepartmentRepository departmentRepository,
                           CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
    }

    public List<DepartmentDto> getAllDepartments() {
        return departmentRepository.findAll().stream()
                .map(d -> new DepartmentDto(d.getId(), d.getCode(), d.getName()))
                .toList();
    }

    public List<CourseDto> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(c -> new CourseDto(c.getId(), c.getCourseCode(), c.getTitle(), c.getCredits()))
                .toList();
    }

    public PageResponse<StudentResponse> getStudentsPaged(String departmentCode, int page, int size, String sortBy, String direction) {
        Sort.Direction sortDirection = "asc".equalsIgnoreCase(direction) ? Sort.Direction.ASC : Sort.Direction.DESC;
        String safeSort = switch (sortBy) {
            case "name", "email", "rollNumber", "gpa" -> sortBy;
            default -> "gpa";
        };
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortDirection, safeSort));
        Page<Student> studentPage = studentRepository.findStudentsPaged(departmentCode, pageable);
        List<StudentResponse> content = studentPage.getContent().stream()
                .map(this::toStudentResponse)
                .toList();
        return new PageResponse<>(
                content,
                studentPage.getNumber(),
                studentPage.getSize(),
                studentPage.getTotalElements(),
                studentPage.getTotalPages(),
                studentPage.isLast()
        );
    }

    public Optional<StudentResponse> getStudentDetails(Long id) {
        return studentRepository.findDetailedById(id).map(this::toStudentResponse);
    }

    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        Department department = departmentRepository.findByCodeIgnoreCase(request.departmentCode())
                .orElseThrow(() -> new IllegalArgumentException("Department not found: " + request.departmentCode()));

        Student student = new Student(
                request.rollNumber(),
                request.name(),
                request.email(),
                request.gpa(),
                department
        );
        if (request.phone() != null || request.city() != null || request.dateOfBirth() != null) {
            student.setProfile(new StudentProfile(request.phone(), request.city(), request.dateOfBirth()));
        }
        return toStudentResponse(studentRepository.save(student));
    }

    @Transactional
    public StudentResponse enrollInCourse(Long studentId, Long courseId) {
        Student student = studentRepository.findDetailedById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found: " + studentId));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new IllegalArgumentException("Course not found: " + courseId));
        student.enrollCourse(course);
        return toStudentResponse(studentRepository.save(student));
    }

    public List<DepartmentSummaryDto> getDepartmentSummaries() {
        return studentRepository.fetchDepartmentSummaries();
    }

    public List<StudentResponse> getTopStudents(int limit) {
        int boundedLimit = Math.max(1, Math.min(limit, 50));
        return studentRepository.findTopNStudentsNative(boundedLimit).stream()
                .map(this::toStudentResponse)
                .toList();
    }

    @Transactional
    public int applyGpaBonus(String departmentCode, double bonus) {
        return studentRepository.applyGpaBonusByDepartment(departmentCode.toUpperCase(), bonus);
    }

    private StudentResponse toStudentResponse(Student student) {
        StudentProfile profile = student.getProfile();
        List<String> courses = student.getCourses().stream()
                .map(c -> c.getCourseCode() + " - " + c.getTitle())
                .sorted()
                .toList();
        return new StudentResponse(
                student.getId(),
                student.getRollNumber(),
                student.getName(),
                student.getEmail(),
                student.getGpa(),
                student.getDepartment() != null ? student.getDepartment().getCode() : null,
                student.getDepartment() != null ? student.getDepartment().getName() : null,
                profile != null ? profile.getPhone() : null,
                profile != null ? profile.getCity() : null,
                profile != null ? profile.getDateOfBirth() : null,
                courses
        );
    }
}
