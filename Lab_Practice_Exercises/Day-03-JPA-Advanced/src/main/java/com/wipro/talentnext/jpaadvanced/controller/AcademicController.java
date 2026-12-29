package com.wipro.talentnext.jpaadvanced.controller;

import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.CourseDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.DepartmentDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.DepartmentSummaryDto;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.PageResponse;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.StudentRequest;
import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.StudentResponse;
import com.wipro.talentnext.jpaadvanced.service.AcademicService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AcademicController {

    private final AcademicService academicService;

    public AcademicController(AcademicService academicService) {
        this.academicService = academicService;
    }

    @GetMapping("/departments")
    public List<DepartmentDto> getDepartments() {
        return academicService.getAllDepartments();
    }

    @GetMapping("/courses")
    public List<CourseDto> getCourses() {
        return academicService.getAllCourses();
    }

    @GetMapping("/students")
    public PageResponse<StudentResponse> getStudentsPaged(
            @RequestParam(required = false) String departmentCode,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "gpa") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        return academicService.getStudentsPaged(departmentCode, page, size, sortBy, direction);
    }

    @GetMapping("/students/{id}")
    public ResponseEntity<StudentResponse> getStudentDetails(@PathVariable Long id) {
        return academicService.getStudentDetails(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/students")
    public ResponseEntity<?> createStudent(@RequestBody StudentRequest request) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(academicService.createStudent(request));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    @PostMapping("/students/{studentId}/courses/{courseId}")
    public ResponseEntity<?> enrollCourse(@PathVariable Long studentId, @PathVariable Long courseId) {
        try {
            return ResponseEntity.ok(academicService.enrollInCourse(studentId, courseId));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    @GetMapping("/students/stats/departments")
    public List<DepartmentSummaryDto> getDepartmentStats() {
        return academicService.getDepartmentSummaries();
    }

    @GetMapping("/students/top/{limit}")
    public List<StudentResponse> getTopStudents(@PathVariable int limit) {
        return academicService.getTopStudents(limit);
    }

    @PutMapping("/students/department/{code}/gpa-bonus")
    public Map<String, Object> applyBonus(
            @PathVariable String code,
            @RequestParam(defaultValue = "0.2") double bonus) {
        int updatedRows = academicService.applyGpaBonus(code, bonus);
        return Map.of(
                "departmentCode", code.toUpperCase(),
                "bonusApplied", bonus,
                "updatedStudents", updatedRows
        );
    }
}
