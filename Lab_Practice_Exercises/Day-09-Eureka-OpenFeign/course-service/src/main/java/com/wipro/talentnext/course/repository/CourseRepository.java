package com.wipro.talentnext.course.repository;

import com.wipro.talentnext.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Long> {
}
