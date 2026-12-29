package com.wipro.talentnext.monolith.config;

import com.wipro.talentnext.monolith.course.Course;
import com.wipro.talentnext.monolith.course.CourseRepository;
import com.wipro.talentnext.monolith.department.Department;
import com.wipro.talentnext.monolith.department.DepartmentRepository;
import com.wipro.talentnext.monolith.marks.Marks;
import com.wipro.talentnext.monolith.marks.MarksRepository;
import com.wipro.talentnext.monolith.student.Student;
import com.wipro.talentnext.monolith.student.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedMonolithData(DepartmentRepository deptRepo,
                                       CourseRepository courseRepo,
                                       StudentRepository studentRepo,
                                       MarksRepository marksRepo) {
        return args -> {
            if (deptRepo.count() > 0) {
                return;
            }
            Department cse = deptRepo.save(new Department("CSE", "Computer Science & Engineering", "Dr. Kavitha Rao"));
            Department ece = deptRepo.save(new Department("ECE", "Electronics & Communication", "Dr. Rajesh Menon"));
            Department it = deptRepo.save(new Department("IT", "Information Technology", "Dr. Priya Nair"));

            Course java = courseRepo.save(new Course("CS301", "Spring Boot & REST APIs", 4, "Prof. Arjun Kumar"));
            Course db = courseRepo.save(new Course("CS302", "Relational Databases", 3, "Prof. Meena Iyer"));
            Course dsp = courseRepo.save(new Course("EC301", "Digital Signal Processing", 4, "Prof. Sanjay Das"));

            Student s1 = new Student("CS2024001", "Aarav Sharma", "aarav@university.edu", 3, cse);
            s1.enroll(java);
            s1.enroll(db);

            Student s2 = new Student("EC2024002", "Diya Patel", "diya@university.edu", 2, ece);
            s2.enroll(dsp);

            Student s3 = new Student("IT2024003", "Ananya Iyer", "ananya@university.edu", 4, it);
            s3.enroll(java);
            s3.enroll(db);

            studentRepo.saveAll(List.of(s1, s2, s3));

            marksRepo.saveAll(List.of(
                    new Marks(s1, java, 92.0, "SEM-5"),
                    new Marks(s1, db, 86.5, "SEM-5"),
                    new Marks(s2, dsp, 91.0, "SEM-3"),
                    new Marks(s3, java, 88.0, "SEM-7")
            ));
        };
    }
}
