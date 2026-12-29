package com.wipro.talentnext.exceptionhandling.repository;

import com.wipro.talentnext.exceptionhandling.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByEmailIgnoreCase(String email);

    boolean existsByRollNumberIgnoreCase(String rollNumber);
}
