package com.lms.course.dto;

import java.math.BigDecimal;
import java.util.Map;

public record CourseStatsResponse(
    long totalCourses,
    long publishedCourses,
    long draftCourses,
    long pendingReviewCourses,
    long archivedCourses,
    BigDecimal averagePrice,
    Map<String, Long> coursesByCategory
) {
}
