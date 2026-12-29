import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Student, StudentApiService } from './services/student-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1 style="margin-top: 0">Day 31 — Angular Routing & REST Integration</h1>
      <p>Routes configured: <code>/home</code>, <code>/students</code>, <code>/students/:id</code>, and <code>/add-student</code>.</p>
      <p>Connects via <code>HttpClient</code> to <code>http://localhost:8080/api/students</code> (Spring Boot + MySQL / REST backend).</p>
      <a routerLink="/students">View Students →</a>
    </section>
  `,
})
export class HomeComponent {}

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h2 style="margin-top: 0">Students List</h2>
      @if (loading) {
        <p>Loading student records from Spring Boot...</p>
      }
      @if (error) {
        <div class="error">{{ error }}</div>
      }
      @if (!loading && !error && students.length > 0) {
        <table>
          <thead><tr><th>ID</th><th>Roll No</th><th>Name</th><th>Department</th><th>GPA</th><th>Details</th></tr></thead>
          <tbody>
            @for (s of students; track s.id) {
              <tr>
                <td>{{ s.id }}</td><td>{{ s.rollNumber }}</td><td>{{ s.name }}</td><td>{{ s.department }}</td><td>{{ s.gpa }}</td>
                <td><a [routerLink]="['/students', s.id]">View Details</a></td>
              </tr>
            }
          </tbody>
        </table>
      }
    </section>
  `,
})
export class StudentListComponent implements OnInit {
  private readonly api = inject(StudentApiService);
  students: Student[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.api.getAll().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = `Failed to load students from Spring Boot API (http://localhost:8080/api/students): ${err.message}`;
        this.loading = false;
      },
    });
  }
}

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h2 style="margin-top: 0">Student Detail (Dynamic Route /students/:id)</h2>
      @if (loading) { <p>Loading student...</p> }
      @if (error) { <div class="error">{{ error }}</div> }
      @if (student) {
        <p><strong>ID:</strong> {{ student.id }}</p>
        <p><strong>Roll Number:</strong> {{ student.rollNumber }}</p>
        <p><strong>Name:</strong> {{ student.name }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Department:</strong> {{ student.department }}</p>
        <p><strong>Year:</strong> {{ student.year }} | <strong>GPA:</strong> {{ student.gpa }}</p>
      }
      <a routerLink="/students">← Back to Students</a>
    </section>
  `,
})
export class StudentDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(StudentApiService);
  student: Student | null = null;
  loading = true;
  error = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getById(id).subscribe({
      next: (data) => {
        this.student = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = `Unable to load student #${id}: ${err.message}`;
        this.loading = false;
      },
    });
  }
}

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="card">
      <h2 style="margin-top: 0">Add Student</h2>
      @if (error) { <div class="error">{{ error }}</div> }
      <form (ngSubmit)="submit()">
        <div class="field"><label>Roll Number</label><input name="rollNumber" [(ngModel)]="student.rollNumber" required /></div>
        <div class="field"><label>Name</label><input name="name" [(ngModel)]="student.name" required /></div>
        <div class="field"><label>Email</label><input name="email" type="email" [(ngModel)]="student.email" required /></div>
        <div class="field">
          <label>Department</label>
          <select name="department" [(ngModel)]="student.department">
            <option>Computer Science</option><option>Electronics</option><option>Information Technology</option><option>Mechanical</option>
          </select>
        </div>
        <div class="field"><label>Year (1-4)</label><input name="year" type="number" min="1" max="4" [(ngModel)]="student.year" required /></div>
        <div class="field"><label>GPA (0-10)</label><input name="gpa" type="number" min="0" max="10" step="0.1" [(ngModel)]="student.gpa" required /></div>
        <button type="submit" [disabled]="saving">{{ saving ? 'Saving...' : 'Create Student' }}</button>
      </form>
    </section>
  `,
})
export class AddStudentComponent {
  private readonly api = inject(StudentApiService);
  private readonly router = inject(Router);
  student: Student = { rollNumber: '', name: '', email: '', department: 'Computer Science', year: 1, gpa: 8.0 };
  saving = false;
  error = '';

  submit(): void {
    this.saving = true;
    this.error = '';
    this.api.create(this.student).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (err) => {
        this.error = `Save failed: ${err.message}`;
        this.saving = false;
      },
    });
  }
}
