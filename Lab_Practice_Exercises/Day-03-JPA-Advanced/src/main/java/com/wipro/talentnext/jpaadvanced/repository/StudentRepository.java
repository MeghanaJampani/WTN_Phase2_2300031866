package com.wipro.talentnext.jpaadvanced.repository;

import com.wipro.talentnext.jpaadvanced.dto.AcademicDtos.DepartmentSummaryDto;
import com.wipro.talentnext.jpaadvanced.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("""
            SELECT DISTINCT s FROM Student s
            JOIN FETCH s.department
            LEFT JOIN FETCH s.profile
            LEFT JOIN FETCH s.courses
            WHERE s.id = :id
            """)
    Optional<Student> findDetailedById(@Param("id") Long id);

    @Query(value = """
            SELECT s FROM Student s
            JOIN FETCH s.department d
            LEFT JOIN FETCH s.profile
            WHERE (:deptCode IS NULL OR UPPER(d.code) = UPPER(:deptCode))
            """,
            countQuery = """
            SELECT COUNT(s) FROM Student s
            JOIN s.department d
            WHERE (:deptCode IS NULL OR UPPER(d.code) = UPPER(:deptCode))
            """)
    Page<Student> findStudentsPaged(@Param("deptCode") String deptCode, Pageable pageable);

    @Query("""
            SELECT new com.wipro.talentnext.jpaadvanced.dto.AcademicDtos$DepartmentSummaryDto(
                d.code, d.name, COUNT(s.id), AVG(s.gpa)
            )
            FROM Department d
            LEFT JOIN d.students s
            GROUP BY d.id, d.code, d.name
            ORDER BY d.code
            """)
    List<DepartmentSummaryDto> fetchDepartmentSummaries();

    @Query(value = "SELECT * FROM students ORDER BY gpa DESC LIMIT :limit", nativeQuery = true)
    List<Student> findTopNStudentsNative(@Param("limit") int limit);

    @Modifying(clearAutomatically = true)
    @Query("UPDATE Student s SET s.gpa = CASE WHEN s.gpa + :bonus > 10.0 THEN 10.0 ELSE s.gpa + :bonus END WHERE s.department.code = :deptCode")
    int applyGpaBonusByDepartment(@Param("deptCode") String deptCode, @Param("bonus") double bonus);
}
