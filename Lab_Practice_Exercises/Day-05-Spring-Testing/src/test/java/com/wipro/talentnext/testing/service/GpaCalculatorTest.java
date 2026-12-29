package com.wipro.talentnext.testing.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class GpaCalculatorTest {

    private GpaCalculator calculator;

    @BeforeEach
    void setUp() {
        calculator = new GpaCalculator();
    }

    @ParameterizedTest(name = "GPA {0} -> Grade {1}")
    @CsvSource({
            "9.5, A+",
            "9.0, A+",
            "8.3, A",
            "7.2, B",
            "6.1, C",
            "5.0, D",
            "4.2, F"
    })
    void computesExpectedLetterGrades(double gpa, String expectedGrade) {
        assertEquals(expectedGrade, calculator.computeLetterGrade(gpa));
    }

    @ParameterizedTest
    @ValueSource(doubles = {-0.1, 10.1, 15.0})
    void rejectsOutOfRangeGpa(double invalidGpa) {
        assertThrows(IllegalArgumentException.class, () -> calculator.computeLetterGrade(invalidGpa));
    }

    @Test
    @DisplayName("Dean's list eligibility checks inclusive threshold 8.75")
    void checksDeansListEligibility() {
        assertTrue(calculator.isDeansListEligible(8.75));
        assertTrue(calculator.isDeansListEligible(9.8));
        assertFalse(calculator.isDeansListEligible(8.74));
    }

    @Test
    void calculatesAverageSafelyForEmptyAndPopulatedLists() {
        assertEquals(0.0, calculator.calculateAverage(List.of()));
        assertEquals(8.5, calculator.calculateAverage(List.of(8.0, 9.0)), 0.0001);
    }
}
