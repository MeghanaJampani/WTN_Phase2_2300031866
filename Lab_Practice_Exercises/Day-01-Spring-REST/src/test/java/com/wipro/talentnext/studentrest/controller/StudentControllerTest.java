package com.wipro.talentnext.studentrest.controller;

import com.wipro.talentnext.studentrest.model.Student;
import com.wipro.talentnext.studentrest.repository.InMemoryStudentRepository;
import com.wipro.talentnext.studentrest.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.ObjectMapper;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(StudentController.class)
@Import({StudentService.class, InMemoryStudentRepository.class})
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void healthEndpointReturnsUp() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void getAllStudentsReturnsSeededRecords() throws Exception {
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)));
    }

    @Test
    void filterStudentsByDepartmentReturnsMatchingRecords() throws Exception {
        mockMvc.perform(get("/api/students").param("department", "Computer Science"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }

    @Test
    void getStudentByIdReturnsNotFoundForMissingId() throws Exception {
        mockMvc.perform(get("/api/students/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void createUpdatePatchAndDeleteStudentFlowWorks() throws Exception {
        Student newStudent = new Student(null, "Sneha Nair", "sneha.nair@university.edu", "Data Science", 2, 9.0);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newStudent)))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.id").value(6))
                .andExpect(jsonPath("$.name").value("Sneha Nair"));

        Student updated = new Student(null, "Sneha Nair", "sneha.updated@university.edu", "AI & ML", 3, 9.2);
        mockMvc.perform(put("/api/students/6")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("AI & ML"))
                .andExpect(jsonPath("$.gpa").value(9.2));

        mockMvc.perform(patch("/api/students/6")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"gpa\": 9.5}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.gpa").value(9.5));

        mockMvc.perform(delete("/api/students/6"))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/students/6"))
                .andExpect(status().isNotFound());
    }
}
