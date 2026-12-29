package com.wipro.talentnext.monolith.course;

import com.wipro.talentnext.monolith.exception.DuplicateResourceException;
import com.wipro.talentnext.monolith.exception.ResourceNotFoundException;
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
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with ID: " + id));
    }

    @Transactional
    public Course create(Course course) {
        if (repository.existsByCourseCodeIgnoreCase(course.getCourseCode())) {
            throw new DuplicateResourceException("Course code already exists: " + course.getCourseCode());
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
        Course existing = findById(id);
        repository.delete(existing);
    }
}
