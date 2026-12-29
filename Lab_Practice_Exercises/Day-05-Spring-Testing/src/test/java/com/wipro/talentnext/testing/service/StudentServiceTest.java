package com.wipro.talentnext.testing.service;

import com.wipro.talentnext.testing.exception.DuplicateEmailException;
import com.wipro.talentnext.testing.exception.StudentNotFoundException;
import com.wipro.talentnext.testing.model.Student;
import com.wipro.talentnext.testing.repository.StudentRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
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

    @Nested
    @DisplayName("Read operations")
    class ReadTests {

        @Test
        void getAllStudentsReturnsRepositoryList() {
            when(studentRepository.findAll()).thenReturn(List.of(
                    new Student(1L, "Aarav", "aarav@uni.edu", "CSE", 8.9),
                    new Student(2L, "Diya", "diya@uni.edu", "ECE", 9.2)
            ));

            assertEquals(2, studentService.getAllStudents().size());
        }

        @Test
        void getStudentByIdThrowsWhenMissing() {
            when(studentRepository.findById(404L)).thenReturn(Optional.empty());

            assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(404L));
        }
    }

    @Nested
    @DisplayName("Write operations")
    class WriteTests {

        @Test
        void createStudentNormalizesEmailAndClearsIncomingId() {
            Student incoming = new Student(99L, "Sneha Nair", "  SNEHA@UNI.EDU  ", "IT", 9.1);
            when(studentRepository.existsByEmailIgnoreCase(incoming.getEmail())).thenReturn(false);
            when(studentRepository.save(any(Student.class))).thenAnswer(inv -> inv.getArgument(0));

            studentService.createStudent(incoming);

            ArgumentCaptor<Student> captor = ArgumentCaptor.forClass(Student.class);
            verify(studentRepository).save(captor.capture());
            assertNull(captor.getValue().getId());
            assertEquals("sneha@uni.edu", captor.getValue().getEmail());
        }

        @Test
        void createStudentThrowsWhenEmailAlreadyExists() {
            Student duplicate = new Student(null, "Aarav", "aarav@uni.edu", "CSE", 8.5);
            when(studentRepository.existsByEmailIgnoreCase("aarav@uni.edu")).thenReturn(true);

            assertThrows(DuplicateEmailException.class, () -> studentService.createStudent(duplicate));
            verify(studentRepository, never()).save(any());
        }

        @Test
        void deleteStudentThrowsWhenIdNotFound() {
            when(studentRepository.deleteById(77L)).thenReturn(false);

            assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(77L));
        }
    }
}
