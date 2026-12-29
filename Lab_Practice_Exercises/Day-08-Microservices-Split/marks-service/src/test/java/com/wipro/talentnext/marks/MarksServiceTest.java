package com.wipro.talentnext.marks;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.exception.MarksNotFoundException;
import com.wipro.talentnext.marks.repository.MarksRepository;
import com.wipro.talentnext.marks.service.MarksService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MarksServiceTest {

    @Mock
    private MarksRepository repository;

    @InjectMocks
    private MarksService service;

    @Test
    void createComputesGradeFromScore() {
        Marks m = new Marks(1L, 2L, 84.5, "SEM-5");
        when(repository.save(any(Marks.class))).thenAnswer(inv -> inv.getArgument(0));
        Marks saved = service.create(m);
        assertEquals("A", saved.getGrade());
    }

    @Test
    void findByIdThrowsWhenMissing() {
        when(repository.findById(404L)).thenReturn(Optional.empty());
        assertThrows(MarksNotFoundException.class, () -> service.findById(404L));
    }
}
