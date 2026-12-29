package com.wipro.talentnext.testing.controller;

import com.wipro.talentnext.testing.exception.DuplicateEmailException;
import com.wipro.talentnext.testing.exception.StudentNotFoundException;
import com.wipro.talentnext.testing.model.Student;
import com.wipro.talentnext.testing.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(StudentController.class)
class StudentControllerWebMvcTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @Test
    void getAllStudentsReturnsOkWithJsonArray() throws Exception {
        when(studentService.getAllStudents()).thenReturn(List.of(
                new Student(1L, "Aarav Sharma", "aarav@uni.edu", "CSE", 8.9),
                new Student(2L, "Diya Patel", "diya@uni.edu", "ECE", 9.2)
        ));

        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].name").value("Aarav Sharma"));
    }

    @Test
    void getStudentByIdReturns404WhenNotFound() throws Exception {
        when(studentService.getStudentById(99L)).thenThrow(new StudentNotFoundException(99L));

        mockMvc.perform(get("/api/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Student not found with ID: 99"));
    }

    @Test
    void createStudentReturns201WhenValid() throws Exception {
        Student req = new Student(null, "Meera Joshi", "meera@uni.edu", "IT", 8.8);
        Student saved = new Student(4L, "Meera Joshi", "meera@uni.edu", "IT", 8.8);
        when(studentService.createStudent(any(Student.class))).thenReturn(saved);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(4));
    }

    @Test
    void createStudentReturns409OnDuplicateEmail() throws Exception {
        Student req = new Student(null, "Aarav", "aarav@uni.edu", "CSE", 8.9);
        when(studentService.createStudent(any(Student.class)))
                .thenThrow(new DuplicateEmailException("aarav@uni.edu"));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isConflict());
    }

    @Test
    void createStudentReturns400OnInvalidBody() throws Exception {
        Student invalid = new Student(null, "", "bad-email", "", 11.5);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void updateStudentReturns200() throws Exception {
        Student updated = new Student(1L, "Aarav Updated", "aarav@uni.edu", "AI", 9.3);
        when(studentService.updateStudent(eq(1L), any(Student.class))).thenReturn(updated);

        mockMvc.perform(put("/api/students/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("AI"));
    }

    @Test
    void deleteStudentReturns204And404Properly() throws Exception {
        doNothing().when(studentService).deleteStudent(1L);
        doThrow(new StudentNotFoundException(55L)).when(studentService).deleteStudent(55L);

        mockMvc.perform(delete("/api/students/1"))
                .andExpect(status().isNoContent());

        mockMvc.perform(delete("/api/students/55"))
                .andExpect(status().isNotFound());
    }
}
