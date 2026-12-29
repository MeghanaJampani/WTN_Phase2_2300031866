package com.wipro.talentnext.reactbackend;

import com.wipro.talentnext.reactbackend.StudentBackendApplication.Student;
import com.wipro.talentnext.reactbackend.StudentBackendApplication.StudentController;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;

import static org.junit.jupiter.api.Assertions.assertEquals;

class StudentBackendControllerTest {

    @Test
    void crudAndSearchFlowWorks() {
        StudentController controller = new StudentController();
        assertEquals(5, controller.list(null).size());
        assertEquals(2, controller.list("Computer").size());

        var created = controller.create(new Student(null, "CS2024010", "Sneha Nair", "sneha@uni.edu", "Data Science", 2, 9.0));
        assertEquals(HttpStatus.CREATED, created.getStatusCode());
        Long id = created.getBody().id();

        var updated = controller.update(id, new Student(id, "CS2024010", "Sneha Nair", "sneha@uni.edu", "AI & ML", 3, 9.4));
        assertEquals("AI & ML", updated.getBody().department());

        var deleted = controller.delete(id);
        assertEquals(HttpStatus.NO_CONTENT, deleted.getStatusCode());
    }
}
