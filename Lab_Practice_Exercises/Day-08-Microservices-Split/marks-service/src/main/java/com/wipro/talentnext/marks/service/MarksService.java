package com.wipro.talentnext.marks.service;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.exception.MarksNotFoundException;
import com.wipro.talentnext.marks.repository.MarksRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class MarksService {

    private final MarksRepository repository;

    public MarksService(MarksRepository repository) {
        this.repository = repository;
    }

    public List<Marks> findAll() {
        return repository.findAll();
    }

    public Marks findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new MarksNotFoundException("Marks record not found with ID: " + id));
    }

    public List<Marks> findByStudentId(Long studentId) {
        return repository.findByStudentId(studentId);
    }

    public List<Marks> findByCourseId(Long courseId) {
        return repository.findByCourseId(courseId);
    }

    @Transactional
    public Marks create(Marks marks) {
        marks.setId(null);
        marks.setGrade(Marks.computeGrade(marks.getScore()));
        return repository.save(marks);
    }

    @Transactional
    public Marks update(Long id, Marks updated) {
        Marks existing = findById(id);
        existing.setStudentId(updated.getStudentId());
        existing.setCourseId(updated.getCourseId());
        existing.setScore(updated.getScore());
        existing.setSemester(updated.getSemester());
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
