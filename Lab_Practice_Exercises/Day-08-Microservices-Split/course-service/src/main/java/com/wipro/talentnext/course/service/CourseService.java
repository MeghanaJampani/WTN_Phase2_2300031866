package com.wipro.talentnext.course.service;

import com.wipro.talentnext.course.entity.Course;
import com.wipro.talentnext.course.exception.CourseNotFoundException;
import com.wipro.talentnext.course.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CourseService {

    private final CourseRepository repository;

    public CourseService(CourseRepository repository) {
        this.repository = repository;
    }

    public List<Course> findAll() {
        return repository.findAll();
    }

    public Course findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException("Course not found with ID: " + id));
    }

    @Transactional
    public Course create(Course course) {
        if (repository.existsByCourseCodeIgnoreCase(course.getCourseCode())) {
            throw new IllegalStateException("Course code already exists: " + course.getCourseCode());
        }
        course.setId(null);
        return repository.save(course);
    }

    @Transactional
    public Course update(Long id, Course updated) {
        Course existing = findById(id);
        existing.setCourseCode(updated.getCourseCode());
        existing.setTitle(updated.getTitle());
        existing.setCredits(updated.getCredits());
        existing.setInstructor(updated.getInstructor());
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
