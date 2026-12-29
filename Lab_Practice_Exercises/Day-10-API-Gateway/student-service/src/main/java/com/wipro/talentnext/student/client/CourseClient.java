package com.wipro.talentnext.student.client;

import com.wipro.talentnext.student.dto.StudentDtos.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

/**
 * OpenFeign client using Eureka service discovery name ("course-service").
 * Spring Cloud LoadBalancer resolves instances dynamically with NO hardcoded URLs.
 */
@FeignClient(name = "course-service")
public interface CourseClient {

    @GetMapping("/courses")
    List<CourseDto> getAllCourses();

    @GetMapping("/courses/{id}")
    CourseDto getCourseById(@PathVariable("id") Long id);
}
