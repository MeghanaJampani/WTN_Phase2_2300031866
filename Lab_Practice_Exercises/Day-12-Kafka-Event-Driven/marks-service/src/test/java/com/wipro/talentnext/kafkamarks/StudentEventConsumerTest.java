package com.wipro.talentnext.kafkamarks;

import com.wipro.talentnext.kafkamarks.service.StudentEventConsumer;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.ObjectMapper;

import static org.junit.jupiter.api.Assertions.assertEquals;

class StudentEventConsumerTest {

    @Test
    void consumesAndInitializesMarksSheetForRegisteredStudent() {
        StudentEventConsumer consumer = new StudentEventConsumer(new ObjectMapper());
        String payload = """
                {"eventId":"evt-1","eventType":"STUDENT_REGISTERED","rollNumber":"CS2024001","name":"Aarav","email":"aarav@uni.edu","department":"CSE"}
                """;

        consumer.consumeStudentEvent(payload);

        assertEquals(1, consumer.getReceivedEvents().size());
        assertEquals("CS2024001", consumer.getReceivedEvents().get(0).get("rollNumber"));
        assertEquals("INITIALIZED", consumer.getReceivedEvents().get(0).get("marksSheetStatus"));
    }
}
