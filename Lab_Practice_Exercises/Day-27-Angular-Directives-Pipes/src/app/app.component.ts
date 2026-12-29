import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface StudentRecord {
  id: number;
  name: string;
  department: 'CSE' | 'ECE' | 'IT' | 'MECH';
  gpa: number;
  fees: number;
  enrolledOn: Date;
  status: 'ACTIVE' | 'PROBATION' | 'GRADUATED';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="container">
      <h1 style="margin: 0">Day 27 — Angular Directives & Pipes</h1>

      <section class="card">
        <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap">
          <label><strong>Filter by Department:</strong>
            <select [(ngModel)]="selectedDept">
              <option value="ALL">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
            </select>
          </label>
          <label><input type="checkbox" [(ngModel)]="showClassicSyntax" /> Show classic *ngIf / *ngFor / *ngSwitch section</label>
        </div>

        <h2>1. Modern Control Flow (&#64;if, &#64;for, &#64;switch) + Pipes + ngClass/ngStyle</h2>
        @if (filteredStudents.length === 0) {
          <p>No students match the selected department.</p>
        } @else {
          <table>
            <thead>
              <tr><th>Name (uppercase)</th><th>Dept (lowercase)</th><th>GPA (decimal)</th><th>Tuition (currency)</th><th>Enrolled (date)</th><th>Status (&#64;switch)</th></tr>
            </thead>
            <tbody>
              @for (s of filteredStudents; track s.id) {
                <tr [ngClass]="{ honors: s.gpa >= 9.0, regular: s.gpa >= 8.0 && s.gpa < 9.0, warning: s.gpa < 8.0 }">
                  <td>{{ s.name | uppercase }}</td>
                  <td>{{ s.department | lowercase }}</td>
                  <td [ngStyle]="{ 'font-weight': 'bold', color: s.gpa >= 8.5 ? '#15803d' : '#b45309' }">{{ s.gpa | number:'1.2-2' }}</td>
                  <td>{{ s.fees | currency:'INR':'symbol':'1.0-0' }}</td>
                  <td>{{ s.enrolledOn | date:'mediumDate' }}</td>
                  <td>
                    @switch (s.status) {
                      @case ('ACTIVE') { <span style="color: #15803d">Active</span> }
                      @case ('PROBATION') { <span style="color: #b45309">Probation</span> }
                      @case ('GRADUATED') { <span style="color: #1d4ed8">Graduated</span> }
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </section>

      <section class="card" *ngIf="showClassicSyntax">
        <h2 style="margin-top: 0">2. Classic Structural Directives (*ngIf, *ngFor, *ngSwitch)</h2>
        <ul>
          <li *ngFor="let s of filteredStudents">
            <strong>{{ s.name }}</strong> ({{ s.department }}) —
            <span [ngSwitch]="s.status">
              <span *ngSwitchCase="'ACTIVE'">Currently Enrolled</span>
              <span *ngSwitchCase="'PROBATION'">Academic Watch</span>
              <span *ngSwitchDefault>Alumni</span>
            </span>
          </li>
        </ul>
      </section>
    </main>
  `,
})
export class AppComponent {
  selectedDept = 'ALL';
  showClassicSyntax = true;

  students: StudentRecord[] = [
    { id: 1, name: 'Aarav Sharma', department: 'CSE', gpa: 8.9, fees: 95000, enrolledOn: new Date(2024, 7, 12), status: 'ACTIVE' },
    { id: 2, name: 'Diya Patel', department: 'ECE', gpa: 9.2, fees: 92000, enrolledOn: new Date(2024, 6, 20), status: 'ACTIVE' },
    { id: 3, name: 'Rohan Verma', department: 'CSE', gpa: 8.4, fees: 95000, enrolledOn: new Date(2022, 7, 1), status: 'GRADUATED' },
    { id: 4, name: 'Ananya Iyer', department: 'IT', gpa: 9.45, fees: 98000, enrolledOn: new Date(2025, 0, 10), status: 'ACTIVE' },
    { id: 5, name: 'Karthik Reddy', department: 'MECH', gpa: 7.4, fees: 88000, enrolledOn: new Date(2023, 8, 5), status: 'PROBATION' },
  ];

  get filteredStudents(): StudentRecord[] {
    return this.selectedDept === 'ALL'
      ? this.students
      : this.students.filter((s) => s.department === this.selectedDept);
  }
}
