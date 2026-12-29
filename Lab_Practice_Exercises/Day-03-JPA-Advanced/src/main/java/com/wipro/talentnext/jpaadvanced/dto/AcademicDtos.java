package com.wipro.talentnext.jpaadvanced.dto;

import java.time.LocalDate;
import java.util.List;

public class AcademicDtos {

    public record DepartmentDto(Long id, String code, String name) {
    }

    public record CourseDto(Long id, String courseCode, String title, Integer credits) {
    }

    public record StudentRequest(
            String rollNumber,
            String name,
            String email,
            Double gpa,
            String departmentCode,
            String phone,
            String city,
            LocalDate dateOfBirth
    ) {
    }

    public record StudentResponse(
            Long id,
            String rollNumber,
            String name,
            String email,
            Double gpa,
            String departmentCode,
            String departmentName,
            String phone,
            String city,
            LocalDate dateOfBirth,
            List<String> enrolledCourses
    ) {
    }

    public record DepartmentSummaryDto(
            String departmentCode,
            String departmentName,
            Long studentCount,
            Double averageGpa
    ) {
    }

    public record PageResponse<T>(
            List<T> content,
            int page,
            int size,
            long totalElements,
            int totalPages,
            boolean last
    ) {
    }
}
