import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="profile-banner">
      <!-- Interpolation -->
      <h2 style="margin: 0">{{ student.name }} ({{ student.rollNumber }})</h2>
      <p style="margin: 6px 0 0">{{ student.department }} • Year {{ student.year }} • GPA: {{ student.gpa }}</p>
    </div>

    <section class="card" style="margin-top: 16px">
      <h3 style="margin-top: 0">Two-Way Binding (<code>[(ngModel)]</code>) — Edit Student Profile</h3>
      <div class="grid">
        <label>Name <input [(ngModel)]="student.name" /></label>
        <label>Roll Number <input [(ngModel)]="student.rollNumber" /></label>
        <label>Department
          <select [(ngModel)]="student.department">
            <option>Computer Science</option>
            <option>Electronics</option>
            <option>Information Technology</option>
            <option>Mechanical</option>
          </select>
        </label>
        <label>GPA <input type="number" min="0" max="10" step="0.1" [(ngModel)]="student.gpa" /></label>
      </div>

      <div style="margin-top: 16px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center">
        <!-- Property Binding [disabled] + Event Binding (click) -->
        <button [disabled]="isLocked" (click)="incrementCredits()">+ Add Course Credit ({{ credits }})</button>
        <button (click)="toggleLock()" style="background: #475569">
          {{ isLocked ? 'Unlock Button' : 'Lock Button' }}
        </button>
        <button (click)="resetProfile()" style="background: #dc2626">Reset Profile</button>
      </div>
      <p style="margin-bottom: 0; font-size: 0.9rem; color: #475569">
        Event log: <strong>{{ lastAction }}</strong> | Avatar status:
        <span [attr.aria-label]="student.name" [style.color]="student.gpa >= 8.5 ? '#15803d' : '#b45309'">
          {{ student.gpa >= 8.5 ? 'Honors Standing' : 'Good Standing' }}
        </span>
      </p>
    </section>
  `,
})
export class StudentComponent {
  student = {
    name: 'Aarav Sharma',
    rollNumber: 'CS2024001',
    department: 'Computer Science',
    year: 3,
    gpa: 8.9,
  };
  credits = 16;
  isLocked = false;
  lastAction = 'Loaded default student profile';

  incrementCredits(): void {
    this.credits += 3;
    this.lastAction = `Added 3 credits (total: ${this.credits})`;
  }

  toggleLock(): void {
    this.isLocked = !this.isLocked;
    this.lastAction = this.isLocked ? 'Locked credit button' : 'Unlocked credit button';
  }

  resetProfile(): void {
    this.student = { name: 'Aarav Sharma', rollNumber: 'CS2024001', department: 'Computer Science', year: 3, gpa: 8.9 };
    this.credits = 16;
    this.isLocked = false;
    this.lastAction = 'Profile reset';
  }
}
