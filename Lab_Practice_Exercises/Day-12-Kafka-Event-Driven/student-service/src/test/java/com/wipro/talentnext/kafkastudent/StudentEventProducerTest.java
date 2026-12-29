package com.wipro.talentnext.kafkastudent;

import com.wipro.talentnext.kafkastudent.event.StudentEvents.StudentEvent;
import com.wipro.talentnext.kafkastudent.event.StudentEvents.StudentRegistrationRequest;
import com.wipro.talentnext.kafkastudent.service.StudentEventProducer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import tools.jackson.databind.ObjectMapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.contains;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class StudentEventProducerTest {

    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @Test
    void publishesStudentRegisteredEventToStudentEventsTopic() {
        StudentEventProducer producer = new StudentEventProducer(kafkaTemplate, new ObjectMapper(), "student-events");
        StudentRegistrationRequest req = new StudentRegistrationRequest("CS2024001", "Aarav", "aarav@uni.edu", "CSE");

        StudentEvent event = producer.publishStudentRegistered(req);

        assertEquals("STUDENT_REGISTERED", event.eventType());
        verify(kafkaTemplate).send(eq("student-events"), eq("CS2024001"), contains("Aarav"));
    }
}
