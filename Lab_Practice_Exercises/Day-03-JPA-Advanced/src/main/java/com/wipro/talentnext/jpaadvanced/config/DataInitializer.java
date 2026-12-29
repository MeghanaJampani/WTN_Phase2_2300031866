package com.wipro.talentnext.jpaadvanced.config;

import com.wipro.talentnext.jpaadvanced.entity.Course;
import com.wipro.talentnext.jpaadvanced.entity.Department;
import com.wipro.talentnext.jpaadvanced.entity.Student;
import com.wipro.talentnext.jpaadvanced.entity.StudentProfile;
import com.wipro.talentnext.jpaadvanced.repository.CourseRepository;
import com.wipro.talentnext.jpaadvanced.repository.DepartmentRepository;
import com.wipro.talentnext.jpaadvanced.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedAcademicData(DepartmentRepository departmentRepository,
                                       CourseRepository courseRepository,
                                       StudentRepository studentRepository) {
        return args -> {
            if (departmentRepository.count() > 0) {
                return;
            }
            Department cse = departmentRepository.save(new Department("CSE", "Computer Science & Engineering"));
            Department ece = departmentRepository.save(new Department("ECE", "Electronics & Communication"));
            Department it = departmentRepository.save(new Department("IT", "Information Technology"));

            Course java = courseRepository.save(new Course("CS301", "Spring Boot Microservices", 4));
            Course db = courseRepository.save(new Course("CS302", "Database Systems", 3));
            Course react = courseRepository.save(new Course("IT305", "Modern Web Development", 3));
            Course vlsi = courseRepository.save(new Course("EC301", "Digital Signal Processing", 4));

            Student s1 = new Student("CSE001", "Aarav Sharma", "aarav.s@university.edu", 8.9, cse);
            s1.setProfile(new StudentProfile("9876543210", "Hyderabad", LocalDate.of(2003, 4, 12)));
            s1.enrollCourse(java);
            s1.enrollCourse(db);

            Student s2 = new Student("CSE002", "Rohan Verma", "rohan.v@university.edu", 8.4, cse);
            s2.setProfile(new StudentProfile("9876543211", "Bengaluru", LocalDate.of(2002, 11, 20)));
            s2.enrollCourse(java);

            Student s3 = new Student("ECE001", "Diya Patel", "diya.p@university.edu", 9.1, ece);
            s3.setProfile(new StudentProfile("9876543212", "Ahmedabad", LocalDate.of(2004, 1, 8)));
            s3.enrollCourse(vlsi);

            Student s4 = new Student("IT001", "Ananya Iyer", "ananya.i@university.edu", 9.4, it);
            s4.setProfile(new StudentProfile("9876543213", "Chennai", LocalDate.of(2003, 7, 15)));
            s4.enrollCourse(react);
            s4.enrollCourse(db);

            studentRepository.saveAll(List.of(s1, s2, s3, s4));
        };
    }
}
