package com.wipro.talentnext.monolith.department;

import com.wipro.talentnext.monolith.exception.DuplicateResourceException;
import com.wipro.talentnext.monolith.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class DepartmentService {

    private final DepartmentRepository repository;

    public DepartmentService(DepartmentRepository repository) {
        this.repository = repository;
    }

    public List<Department> findAll() {
        return repository.findAll();
    }

    public Department findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with ID: " + id));
    }

    @Transactional
    public Department create(Department department) {
        if (repository.existsByCodeIgnoreCase(department.getCode())) {
            throw new DuplicateResourceException("Department code already exists: " + department.getCode());
        }
        department.setId(null);
        return repository.save(department);
    }

    @Transactional
    public Department update(Long id, Department updated) {
        Department existing = findById(id);
        existing.setCode(updated.getCode());
        existing.setName(updated.getName());
        existing.setHeadOfDepartment(updated.getHeadOfDepartment());
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        Department existing = findById(id);
        repository.delete(existing);
    }
}
