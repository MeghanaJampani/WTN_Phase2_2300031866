package com.wipro.talentnext.testing.service;

import java.util.List;

public class GpaCalculator {

    public String computeLetterGrade(double gpa) {
        if (gpa < 0.0 || gpa > 10.0) {
            throw new IllegalArgumentException("GPA must be between 0.0 and 10.0");
        }
        if (gpa >= 9.0) {
            return "A+";
        }
        if (gpa >= 8.0) {
            return "A";
        }
        if (gpa >= 7.0) {
            return "B";
        }
        if (gpa >= 6.0) {
            return "C";
        }
        if (gpa >= 5.0) {
            return "D";
        }
        return "F";
    }

    public boolean isDeansListEligible(double gpa) {
        return gpa >= 8.75 && gpa <= 10.0;
    }

    public double calculateAverage(List<Double> gpas) {
        if (gpas == null || gpas.isEmpty()) {
            return 0.0;
        }
        return gpas.stream()
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
    }
}
