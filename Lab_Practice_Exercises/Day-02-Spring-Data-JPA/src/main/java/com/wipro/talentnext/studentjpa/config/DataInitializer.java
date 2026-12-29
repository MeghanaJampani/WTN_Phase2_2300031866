package com.wipro.talentnext.studentjpa.config;

import com.wipro.talentnext.studentjpa.entity.Student;
import com.wipro.talentnext.studentjpa.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedStudents(StudentRepository studentRepository) {
        return args -> {
            if (studentRepository.count() == 0) {
                studentRepository.saveAll(List.of(
                        new Student("CS2024001", "Aarav Sharma", "aarav.sharma@university.edu", "Computer Science", 3, 8.9),
                        new Student("EC2024002", "Diya Patel", "diya.patel@university.edu", "Electronics", 2, 9.1),
                        new Student("CS2024003", "Rohan Verma", "rohan.verma@university.edu", "Computer Science", 4, 8.4),
                        new Student("IT2024004", "Ananya Iyer", "ananya.iyer@university.edu", "Information Technology", 1, 9.3),
                        new Student("ME2024005", "Karthik Reddy", "karthik.reddy@university.edu", "Mechanical", 3, 7.8)
                ));
            }
        };
    }
}
