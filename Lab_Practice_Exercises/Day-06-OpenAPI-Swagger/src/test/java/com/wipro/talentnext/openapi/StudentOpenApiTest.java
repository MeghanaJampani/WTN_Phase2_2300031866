package com.wipro.talentnext.openapi;

import com.wipro.talentnext.openapi.dto.StudentRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.ObjectMapper;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StudentOpenApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void openApiDocsContainAllCrudEndpointsSchemasAndResponses() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.openapi").value(containsString("3.")))
                .andExpect(jsonPath("$.info.title").value("Student Management System REST API"))
                .andExpect(jsonPath("$.info.version").value("1.0.0"))
                .andExpect(jsonPath("$.paths['/api/students'].get.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post.responses['201']").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post.responses['400']").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post.responses['409']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].get.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].get.responses['404']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].put.responses['200']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].delete.responses['204']").exists())
                .andExpect(jsonPath("$.components.schemas.StudentRequest").exists())
                .andExpect(jsonPath("$.components.schemas.StudentResponse").exists())
                .andExpect(jsonPath("$.components.schemas.ErrorResponse").exists());
    }

    @Test
    void swaggerUiRedirectsAndLoads() throws Exception {
        mockMvc.perform(get("/swagger-ui.html"))
                .andExpect(status().is3xxRedirection());

        mockMvc.perform(get("/swagger-ui/index.html"))
                .andExpect(status().isOk());
    }

    @Test
    void getStudentsSupportsFiltering() throws Exception {
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)));

        mockMvc.perform(get("/api/students")
                        .param("department", "Computer Science")
                        .param("minGpa", "8.5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name").value("Aarav Sharma"));
    }

    @Test
    void fullCrudLifecycleWorksWithValidationAndErrors() throws Exception {
        StudentRequest valid = new StudentRequest(
                "CS2024006", "Sneha Nair", "sneha.nair@university.edu", "Data Science", 2, 9.1
        );

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(valid)))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.id").value(6));

        // Duplicate email -> 409 Conflict
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(valid)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));

        // Invalid body -> 400 Bad Request
        StudentRequest invalid = new StudentRequest("BAD", "S", "bad-email", "", 9, 12.0);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.rollNumber").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists());

        // Update -> 200 OK
        StudentRequest updated = new StudentRequest(
                "CS2024006", "Sneha Nair", "sneha.nair@university.edu", "AI & ML", 3, 9.4
        );
        mockMvc.perform(put("/api/students/6")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("AI & ML"))
                .andExpect(jsonPath("$.gpa").value(9.4));

        // Delete -> 204 No Content
        mockMvc.perform(delete("/api/students/6"))
                .andExpect(status().isNoContent());

        // Missing -> 404 Not Found
        mockMvc.perform(get("/api/students/6"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }
}
