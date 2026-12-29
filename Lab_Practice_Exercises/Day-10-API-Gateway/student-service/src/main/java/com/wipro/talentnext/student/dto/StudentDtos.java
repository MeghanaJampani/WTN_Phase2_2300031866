package com.wipro.talentnext.student.dto;

import java.util.List;

public class StudentDtos {

    public record CourseDto(Long id, String courseCode, String title, Integer credits, String instructor) {
    }

    public record StudentWithCoursesResponse(
            Long id,
            String rollNumber,
            String name,
            String email,
            String department,
            Integer year,
            List<CourseDto> availableCourses
    ) {
    }
}
