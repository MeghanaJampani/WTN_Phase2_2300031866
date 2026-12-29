package com.wipro.talentnext.student;

import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.exception.StudentNotFoundException;
import com.wipro.talentnext.student.repository.StudentRepository;
import com.wipro.talentnext.student.service.StudentService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @InjectMocks
    private StudentService service;

    @Test
    void findByIdReturnsStudent() {
        Student s = new Student("CS2024001", "Aarav", "aarav@uni.edu", "CSE", 3);
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        assertEquals("Aarav", service.findById(1L).getName());
    }

    @Test
    void findByIdThrowsWhenMissing() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> service.findById(99L));
    }
}
