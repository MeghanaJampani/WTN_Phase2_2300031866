package com.wipro.talentnext.kafkamarks.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final ObjectMapper objectMapper;
    private final List<Map<String, Object>> receivedEvents = new CopyOnWriteArrayList<>();

    public StudentEventConsumer(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @KafkaListener(topics = "${app.kafka.topic:student-events}", groupId = "${spring.kafka.consumer.group-id:marks-service-group}")
    public void consumeStudentEvent(String message) {
        log.info("[KAFKA CONSUMER] Received event from 'student-events': {}", message);
        try {
            JsonNode node = objectMapper.readTree(message);
            String rollNumber = node.path("rollNumber").asText("UNKNOWN");
            String name = node.path("name").asText("UNKNOWN");
            String eventType = node.path("eventType").asText("UNKNOWN");
            receivedEvents.add(Map.of(
                    "eventType", eventType,
                    "rollNumber", rollNumber,
                    "name", name,
                    "marksSheetStatus", "INITIALIZED"
            ));
        } catch (Exception ex) {
            log.warn("Failed to parse Kafka payload: {}", ex.getMessage());
            receivedEvents.add(Map.of("rawPayload", message, "marksSheetStatus", "PARSE_ERROR"));
        }
    }

    public List<Map<String, Object>> getReceivedEvents() {
        return List.copyOf(receivedEvents);
    }
}
