package com.wipro.talentnext.kafkastudent.service;

import com.wipro.talentnext.kafkastudent.event.StudentEvents.StudentEvent;
import com.wipro.talentnext.kafkastudent.event.StudentEvents.StudentRegistrationRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.time.Instant;
import java.util.UUID;

@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;
    private final String topicName;

    public StudentEventProducer(KafkaTemplate<String, String> kafkaTemplate,
                                ObjectMapper objectMapper,
                                @Value("${app.kafka.topic:student-events}") String topicName) {
        this.kafkaTemplate = kafkaTemplate;
        this.objectMapper = objectMapper;
        this.topicName = topicName;
    }

    public StudentEvent publishStudentRegistered(StudentRegistrationRequest request) {
        StudentEvent event = new StudentEvent(
                UUID.randomUUID().toString(),
                "STUDENT_REGISTERED",
                request.rollNumber(),
                request.name(),
                request.email(),
                request.department(),
                Instant.now()
        );
        String payload = objectMapper.writeValueAsString(event);
        kafkaTemplate.send(topicName, event.rollNumber(), payload);
        log.info("[KAFKA PRODUCER] Published {} to topic '{}': {}", event.eventType(), topicName, payload);
        return event;
    }
}
