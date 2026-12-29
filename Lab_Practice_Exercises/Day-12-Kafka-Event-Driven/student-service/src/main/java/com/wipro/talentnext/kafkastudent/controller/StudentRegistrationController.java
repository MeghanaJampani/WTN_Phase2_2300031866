package com.wipro.talentnext.kafkastudent.controller;

import com.wipro.talentnext.kafkastudent.event.StudentEvents.StudentEvent;
import com.wipro.talentnext.kafkastudent.event.StudentEvents.StudentRegistrationRequest;
import com.wipro.talentnext.kafkastudent.service.StudentEventProducer;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentRegistrationController {

    private final StudentEventProducer producer;

    public StudentRegistrationController(StudentEventProducer producer) {
        this.producer = producer;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerStudent(@Valid @RequestBody StudentRegistrationRequest request) {
        StudentEvent event = producer.publishStudentRegistered(request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(Map.of(
                "message", "Student registration event published to Kafka topic 'student-events'",
                "event", event
        ));
    }
}
