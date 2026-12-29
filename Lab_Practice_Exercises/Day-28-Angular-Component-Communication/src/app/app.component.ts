import { Component } from '@angular/core';
import { StudentCardComponent, StudentCardItem } from './student-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCardComponent],
  template: `
    <main class="container">
      <h1 style="margin: 0">Day 28 — Parent & Child Communication (&#64;Input / &#64;Output / EventEmitter)</h1>

      <section class="card">
        <strong>Parent State:</strong>
        @if (selectedStudent) {
          Selected <strong>{{ selectedStudent.name }}</strong> ({{ selectedStudent.rollNumber }}) — Last event: {{ lastEvent }}
        } @else {
          Click "Select" on any child StudentCard below.
        }
      </section>

      <div class="grid">
        @for (s of students; track s.id) {
          <app-student-card
            [student]="s"
            [isSelected]="selectedStudent?.id === s.id"
            (selectStudent)="onSelect($event)"
            (removeStudent)="onRemove($event)"
          />
        }
      </div>
    </main>
  `,
})
export class AppComponent {
  students: StudentCardItem[] = [
    { id: 1, rollNumber: 'CS2024001', name: 'Aarav Sharma', department: 'CSE', gpa: 8.9 },
    { id: 2, rollNumber: 'EC2024002', name: 'Diya Patel', department: 'ECE', gpa: 9.1 },
    { id: 3, rollNumber: 'IT2024003', name: 'Ananya Iyer', department: 'IT', gpa: 9.3 },
    { id: 4, rollNumber: 'ME2024004', name: 'Karthik Reddy', department: 'MECH', gpa: 7.8 },
  ];

  selectedStudent: StudentCardItem | null = null;
  lastEvent = 'None';

  onSelect(student: StudentCardItem): void {
    this.selectedStudent = student;
    this.lastEvent = `selectStudent emitted for ${student.name}`;
  }

  onRemove(id: number): void {
    this.students = this.students.filter((s) => s.id !== id);
    if (this.selectedStudent?.id === id) {
      this.selectedStudent = null;
    }
    this.lastEvent = `removeStudent emitted for ID #${id}`;
  }
}
