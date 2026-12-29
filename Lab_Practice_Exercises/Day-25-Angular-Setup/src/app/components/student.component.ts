import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <section class="card">
      <h2 style="margin-top: 0">Featured Student</h2>
      <p><strong>Name:</strong> {{ student.name }}</p>
      <p><strong>Roll Number:</strong> {{ student.rollNumber }}</p>
      <p><strong>Department:</strong> {{ student.department }}</p>
      <p><strong>Year:</strong> Year {{ student.year }} | <strong>GPA:</strong> {{ student.gpa }}</p>
    </section>
  `,
})
export class StudentComponent {
  student = {
    name: 'Aarav Sharma',
    rollNumber: 'CS2024001',
    department: 'Computer Science & Engineering',
    year: 3,
    gpa: 8.9,
  };
}
