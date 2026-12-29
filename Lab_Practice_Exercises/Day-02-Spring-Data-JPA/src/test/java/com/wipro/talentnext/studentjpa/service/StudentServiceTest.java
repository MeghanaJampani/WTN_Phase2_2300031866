package com.wipro.talentnext.studentjpa.service;

import com.wipro.talentnext.studentjpa.entity.Student;
import com.wipro.talentnext.studentjpa.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    void createStudentSavesWhenUnique() {
        Student student = new Student("CS2024010", "Meera Joshi", "meera@university.edu", "Computer Science", 2, 8.8);
        when(studentRepository.existsByEmail(student.getEmail())).thenReturn(false);
        when(studentRepository.existsByRollNumber(student.getRollNumber())).thenReturn(false);
        when(studentRepository.save(student)).thenReturn(student);

        Student saved = studentService.create(student);

        assertEquals("CS2024010", saved.getRollNumber());
        verify(studentRepository).save(student);
    }

    @Test
    void createStudentRejectsDuplicateEmail() {
        Student student = new Student("CS2024011", "Vikram Rao", "dup@university.edu", "Computer Science", 3, 8.0);
        when(studentRepository.existsByEmail("dup@university.edu")).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> studentService.create(student));
        verify(studentRepository, never()).save(any());
    }

    @Test
    void findTopPerformersDelegatesToDerivedQuery() {
        Student top = new Student("IT2024004", "Ananya Iyer", "ananya@university.edu", "IT", 1, 9.3);
        when(studentRepository.findByGpaGreaterThanEqualOrderByGpaDesc(9.0)).thenReturn(List.of(top));

        List<Student> result = studentService.findTopPerformers(9.0);

        assertEquals(1, result.size());
        assertEquals("Ananya Iyer", result.get(0).getName());
    }

    @Test
    void updateReturnsEmptyWhenStudentMissing() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        Optional<Student> result = studentService.update(99L,
                new Student("CS99", "Ghost", "ghost@university.edu", "CS", 1, 7.0));

        assertTrue(result.isEmpty());
    }

    @Test
    void deleteReturnsFalseWhenIdDoesNotExist() {
        when(studentRepository.existsById(42L)).thenReturn(false);

        assertFalse(studentService.delete(42L));
        verify(studentRepository, never()).deleteById(42L);
    }
}
