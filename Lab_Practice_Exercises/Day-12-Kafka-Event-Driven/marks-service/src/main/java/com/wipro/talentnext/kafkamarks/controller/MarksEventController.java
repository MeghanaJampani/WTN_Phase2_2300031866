package com.wipro.talentnext.kafkamarks.controller;

import com.wipro.talentnext.kafkamarks.service.StudentEventConsumer;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/events")
public class MarksEventController {

    private final StudentEventConsumer consumer;

    public MarksEventController(StudentEventConsumer consumer) {
        this.consumer = consumer;
    }

    @GetMapping
    public List<Map<String, Object>> getReceivedEvents() {
        return consumer.getReceivedEvents();
    }
}
