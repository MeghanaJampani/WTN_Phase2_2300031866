package com.wipro.talentnext.exceptionhandling.controller;

import com.wipro.talentnext.exceptionhandling.dto.StudentRequest;
import com.wipro.talentnext.exceptionhandling.exception.BusinessRuleViolationException;
import com.wipro.talentnext.exceptionhandling.exception.DuplicateResourceException;
import com.wipro.talentnext.exceptionhandling.exception.GlobalExceptionHandler;
import com.wipro.talentnext.exceptionhandling.exception.StudentNotFoundException;
import com.wipro.talentnext.exceptionhandling.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.ObjectMapper;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(StudentController.class)
@Import(GlobalExceptionHandler.class)
class StudentControllerExceptionTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @Test
    void returns404StructuredErrorWhenStudentNotFound() throws Exception {
        when(studentService.findById(99L)).thenThrow(new StudentNotFoundException(99L));

        mockMvc.perform(get("/api/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Student not found with ID: 99"))
                .andExpect(jsonPath("$.path").value("/api/students/99"));
    }

    @Test
    void returns400WithFieldErrorsWhenPayloadInvalid() throws Exception {
        StudentRequest invalid = new StudentRequest("bad", "A", "not-an-email", "", 7, 12.5);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.fieldErrors.rollNumber").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.year").exists())
                .andExpect(jsonPath("$.fieldErrors.gpa").exists());
    }

    @Test
    void returns409WhenDuplicateStudentCreated() throws Exception {
        StudentRequest valid = new StudentRequest("CS2024001", "Aarav Sharma", "aarav@uni.edu", "Computer Science", 3, 8.9);
        when(studentService.create(any(StudentRequest.class)))
                .thenThrow(new DuplicateResourceException("A student with email already exists: aarav@uni.edu"));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(valid)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    void returns422WhenBusinessRuleViolated() throws Exception {
        StudentRequest valid = new StudentRequest("CS2024002", "Diya Patel", "diya@uni.edu", "Electronics", 1, 10.0);
        when(studentService.create(any(StudentRequest.class)))
                .thenThrow(new BusinessRuleViolationException("First-year provisional records cannot be initialized with a 10.0 GPA"));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(valid)))
                .andExpect(status().isUnprocessableContent())
                .andExpect(jsonPath("$.status").value(422));
    }

    @Test
    void returns400WhenPathVariableTypeMismatch() throws Exception {
        mockMvc.perform(get("/api/students/abc"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void returns400WhenJsonMalformed() throws Exception {
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{invalid-json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Malformed JSON request body"));
    }
}
