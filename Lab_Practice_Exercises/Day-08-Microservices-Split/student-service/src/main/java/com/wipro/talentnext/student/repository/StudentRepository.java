package com.wipro.talentnext.student.repository;

import com.wipro.talentnext.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByDepartmentIgnoreCase(String department);
    boolean existsByEmailIgnoreCase(String email);
}
