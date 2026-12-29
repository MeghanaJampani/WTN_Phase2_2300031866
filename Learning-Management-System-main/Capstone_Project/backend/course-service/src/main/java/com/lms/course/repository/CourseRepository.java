package com.lms.course.repository;

import com.lms.course.entity.Course;
import com.lms.course.entity.CourseLevel;
import com.lms.course.entity.CourseStatus;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    boolean existsByTitleIgnoreCase(String title);

    boolean existsByTitleIgnoreCaseAndIdNot(String title, Long id);

    List<Course> findByCategoryIgnoreCase(String category);

    List<Course> findByStatus(CourseStatus status);

    List<Course> findByLevel(CourseLevel level);

    long countByStatus(CourseStatus status);

    @Query("""
        SELECT c FROM Course c
        WHERE (:category IS NULL OR LOWER(c.category) = LOWER(:category))
          AND (:level IS NULL OR c.level = :level)
          AND (:status IS NULL OR c.status = :status)
          AND (:minPrice IS NULL OR c.price >= :minPrice)
          AND (:maxPrice IS NULL OR c.price <= :maxPrice)
          AND (
              :search IS NULL
              OR LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%'))
              OR LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%'))
              OR LOWER(c.category) LIKE LOWER(CONCAT('%', :search, '%'))
              OR LOWER(c.instructorName) LIKE LOWER(CONCAT('%', :search, '%'))
          )
        """)
    List<Course> searchCourses(
        @Param("search") String search,
        @Param("category") String category,
        @Param("level") CourseLevel level,
        @Param("status") CourseStatus status,
        @Param("minPrice") BigDecimal minPrice,
        @Param("maxPrice") BigDecimal maxPrice,
        Sort sort
    );
}
