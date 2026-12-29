import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="container">
      <h1 style="margin: 0">Day 30 — Angular Services & Dependency Injection</h1>

      <section class="card">
        <h2 style="margin-top: 0">{{ editingId ? 'Update Student #' + editingId : 'Add Student via StudentService' }}</h2>
        <div class="grid">
          <input [(ngModel)]="form.rollNumber" placeholder="Roll No (CS2024010)" />
          <input [(ngModel)]="form.name" placeholder="Name" />
          <input [(ngModel)]="form.email" placeholder="Email" />
          <select [(ngModel)]="form.department">
            <option>CSE</option><option>ECE</option><option>IT</option><option>MECH</option>
          </select>
          <input type="number" step="0.1" min="0" max="10" [(ngModel)]="form.gpa" placeholder="GPA" />
        </div>
        <div style="margin-top: 12px">
          <button (click)="save()">{{ editingId ? 'Update' : 'Add Student' }}</button>
          @if (editingId) {
            <button class="secondary" (click)="cancel()">Cancel</button>
          }
        </div>
      </section>

      <section class="card">
        <h2 style="margin-top: 0">Students ({{ students.length }})</h2>
        <table>
          <thead><tr><th>ID</th><th>Roll</th><th>Name</th><th>Dept</th><th>GPA</th><th>Actions</th></tr></thead>
          <tbody>
            @for (s of students; track s.id) {
              <tr>
                <td>{{ s.id }}</td><td>{{ s.rollNumber }}</td><td>{{ s.name }}</td><td>{{ s.department }}</td><td>{{ s.gpa }}</td>
                <td>
                  <button (click)="inspect(s.id)">Inspect</button>
                  <button class="secondary" (click)="edit(s)">Edit</button>
                  <button class="danger" (click)="remove(s.id)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
        @if (inspected) {
          <p style="margin-bottom: 0"><strong>getStudentById({{ inspected.id }}):</strong> {{ inspected.name }} — {{ inspected.email }} ({{ inspected.department }})</p>
        }
      </section>
    </main>
  `,
})
export class AppComponent {
  private readonly studentService = inject(StudentService);

  students: Student[] = this.studentService.getStudents();
  inspected: Student | undefined;
  editingId: number | null = null;
  form: Omit<Student, 'id'> = { rollNumber: '', name: '', email: '', department: 'CSE', gpa: 8.0 };

  save(): void {
    if (!this.form.name.trim() || !this.form.rollNumber.trim()) return;
    if (this.editingId !== null) {
      this.studentService.updateStudent(this.editingId, { ...this.form });
    } else {
      this.studentService.addStudent({ ...this.form });
    }
    this.refresh();
    this.cancel();
  }

  inspect(id: number): void {
    this.inspected = this.studentService.getStudentById(id);
  }

  edit(student: Student): void {
    this.editingId = student.id;
    this.form = { rollNumber: student.rollNumber, name: student.name, email: student.email, department: student.department, gpa: student.gpa };
  }

  remove(id: number): void {
    this.studentService.deleteStudent(id);
    if (this.inspected?.id === id) this.inspected = undefined;
    this.refresh();
  }

  cancel(): void {
    this.editingId = null;
    this.form = { rollNumber: '', name: '', email: '', department: 'CSE', gpa: 8.0 };
  }

  private refresh(): void {
    this.students = this.studentService.getStudents();
  }
}
