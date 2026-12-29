package com.wipro.talentnext.monolith.marks;

import com.wipro.talentnext.monolith.course.Course;
import com.wipro.talentnext.monolith.course.CourseService;
import com.wipro.talentnext.monolith.exception.ResourceNotFoundException;
import com.wipro.talentnext.monolith.student.Student;
import com.wipro.talentnext.monolith.student.StudentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public List<Marks> findAll() {
        return marksRepository.findAll();
    }

    public Marks findById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks record not found with ID: " + id));
    }

    public List<Marks> findByStudent(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public List<Marks> findByCourse(Long courseId) {
        return marksRepository.findByCourseId(courseId);
    }

    @Transactional
    public Marks create(MarksRequest req) {
        Student student = studentService.findById(req.studentId());
        Course course = courseService.findById(req.courseId());
        Marks marks = new Marks(student, course, req.score(), req.semester());
        return marksRepository.save(marks);
    }

    @Transactional
    public Marks update(Long id, MarksRequest req) {
        Marks existing = findById(id);
        Student student = studentService.findById(req.studentId());
        Course course = courseService.findById(req.courseId());
        existing.setStudent(student);
        existing.setCourse(course);
        existing.setScore(req.score());
        existing.setSemester(req.semester());
        return marksRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        Marks existing = findById(id);
        marksRepository.delete(existing);
    }
}
