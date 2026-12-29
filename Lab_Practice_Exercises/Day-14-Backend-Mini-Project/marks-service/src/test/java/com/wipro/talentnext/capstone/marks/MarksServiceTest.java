package com.wipro.talentnext.capstone.marks;

import com.wipro.talentnext.capstone.marks.MarksServiceApplication.Marks;
import com.wipro.talentnext.capstone.marks.MarksServiceApplication.MarksEventListener;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class MarksServiceTest {
    @Test void computesGradesAndStoresKafkaEvents() {
        assertEquals("A+", Marks.computeGrade(95.0));
        assertEquals("B", Marks.computeGrade(72.0));
        MarksEventListener listener = new MarksEventListener();
        listener.onStudentEvent("{\"rollNumber\":\"CS100\"}");
        assertEquals(1, listener.getEvents().size());
    }
}
