package com.lms.course.service;

import com.lms.course.dto.CourseMapper;
import com.lms.course.dto.CourseRequest;
import com.lms.course.dto.CourseResponse;
import com.lms.course.dto.CourseStatsResponse;
import com.lms.course.entity.Course;
import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;
import com.lms.course.exception.BadRequestException;
import com.lms.course.exception.DuplicateResourceException;
import com.lms.course.exception.ResourceNotFoundException;
import com.lms.course.repository.CourseRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class CourseService {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
        "id", "title", "price", "rating", "enrolledCount", "createdAt", "updatedAt"
    );

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Transactional
    public CourseResponse createCourse(CourseRequest request) {
        String normalizedTitle = request.title().trim();
        if (courseRepository.existsByTitleIgnoreCase(normalizedTitle)) {
            throw new DuplicateResourceException(
                "A course with the title '" + normalizedTitle + "' already exists."
            );
        }

        Course course = CourseMapper.toEntity(request);
        Course saved = courseRepository.save(course);
        return CourseMapper.toResponse(saved);
    }

    public List<CourseResponse> getAllCourses(
        String search,
        String category,
        CourseLevel level,
        CourseStatus status,
        BigDecimal minPrice,
        BigDecimal maxPrice,
        String sortBy,
        String sortDir
    ) {
        if (minPrice != null && maxPrice != null && minPrice.compareTo(maxPrice) > 0) {
            throw new BadRequestException("minPrice cannot be greater than maxPrice.");
        }

        String normalizedSearch = normalizeOptional(search);
        String normalizedCategory = normalizeOptional(category);
        Sort sort = buildSort(sortBy, sortDir);

        return courseRepository
            .searchCourses(normalizedSearch, normalizedCategory, level, status, minPrice, maxPrice, sort)
            .stream()
            .map(CourseMapper::toResponse)
            .toList();
    }

    public CourseResponse getCourseById(Long id) {
        Course course = findCourseOrThrow(id);
        return CourseMapper.toResponse(course);
    }

    @Transactional
    public CourseResponse updateCourse(Long id, CourseRequest request) {
        Course existing = findCourseOrThrow(id);
        String normalizedTitle = request.title().trim();

        if (courseRepository.existsByTitleIgnoreCaseAndIdNot(normalizedTitle, id)) {
            throw new DuplicateResourceException(
                "Another course with the title '" + normalizedTitle + "' already exists."
            );
        }

        CourseMapper.applyRequest(existing, request);
        Course updated = courseRepository.save(existing);
        return CourseMapper.toResponse(updated);
    }

    @Transactional
    public CourseResponse updateCourseStatus(Long id, CourseStatus newStatus) {
        Course existing = findCourseOrThrow(id);
        existing.setStatus(newStatus);
        Course updated = courseRepository.save(existing);
        return CourseMapper.toResponse(updated);
    }

    @Transactional
    public void deleteCourse(Long id) {
        Course existing = findCourseOrThrow(id);
        courseRepository.delete(existing);
    }

    public CourseStatsResponse getCourseStats() {
        List<Course> all = courseRepository.findAll();
        long total = all.size();
        long published = 0;
        long draft = 0;
        long pendingReview = 0;
        long archived = 0;
        BigDecimal priceSum = BigDecimal.ZERO;
        Map<String, Long> byCategory = new LinkedHashMap<>();

        for (Course course : all) {
            switch (course.getStatus()) {
                case PUBLISHED -> published++;
                case DRAFT -> draft++;
                case PENDING_REVIEW -> pendingReview++;
                case ARCHIVED -> archived++;
            }
            if (course.getPrice() != null) {
                priceSum = priceSum.add(course.getPrice());
            }
            String category = course.getCategory() != null ? course.getCategory() : "General";
            byCategory.merge(category, 1L, Long::sum);
        }

        BigDecimal averagePrice = total == 0
            ? BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP)
            : priceSum.divide(BigDecimal.valueOf(total), 2, RoundingMode.HALF_UP);

        return new CourseStatsResponse(
            total,
            published,
            draft,
            pendingReview,
            archived,
            averagePrice,
            byCategory
        );
    }

    private Course findCourseOrThrow(Long id) {
        return courseRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course", id));
    }

    private String normalizeOptional(String value) {
        if (value == null || value.isBlank() || value.equalsIgnoreCase("ALL")) {
            return null;
        }
        return value.trim();
    }

    private Sort buildSort(String sortBy, String sortDir) {
        String field = (sortBy != null && ALLOWED_SORT_FIELDS.contains(sortBy)) ? sortBy : "createdAt";
        Sort.Direction direction = "asc".equalsIgnoreCase(sortDir)
            ? Sort.Direction.ASC
            : Sort.Direction.DESC;
        return Sort.by(direction, field);
    }
}
