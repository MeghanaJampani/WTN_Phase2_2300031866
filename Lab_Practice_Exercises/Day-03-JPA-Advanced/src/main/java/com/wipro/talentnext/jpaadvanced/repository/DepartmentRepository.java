package com.wipro.talentnext.jpaadvanced.repository;

import com.wipro.talentnext.jpaadvanced.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
    Optional<Department> findByCodeIgnoreCase(String code);
}
