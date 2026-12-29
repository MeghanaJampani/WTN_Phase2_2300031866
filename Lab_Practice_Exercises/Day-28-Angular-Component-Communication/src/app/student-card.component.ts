import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface StudentCardItem {
  id: number;
  rollNumber: string;
  name: string;
  department: string;
  gpa: number;
}

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <div class="card" [class.selected]="isSelected">
      <h3 style="margin-top: 0">{{ student.name }}</h3>
      <p><strong>Roll:</strong> {{ student.rollNumber }}</p>
      <p><strong>Dept:</strong> {{ student.department }} | <strong>GPA:</strong> {{ student.gpa }}</p>
      <button (click)="selectStudent.emit(student)">Select</button>
      <button class="warn" (click)="removeStudent.emit(student.id)">Remove</button>
    </div>
  `,
})
export class StudentCardComponent {
  @Input({ required: true }) student!: StudentCardItem;
  @Input() isSelected = false;

  @Output() selectStudent = new EventEmitter<StudentCardItem>();
  @Output() removeStudent = new EventEmitter<number>();
}
