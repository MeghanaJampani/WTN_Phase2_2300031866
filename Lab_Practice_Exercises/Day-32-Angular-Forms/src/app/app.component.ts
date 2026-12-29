import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';

const API_URL = 'http://localhost:8080/api/students';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <main class="container">
      <h1>Day 32 — Angular Template-Driven & Reactive Forms</h1>
      <div class="grid-2">
        <!-- TEMPLATE-DRIVEN FORM -->
        <section class="card">
          <h2 style="margin-top: 0">1. Template-Driven Form (FormsModule)</h2>
          <form #tdForm="ngForm" (ngSubmit)="submitTemplate(tdForm)" novalidate>
            <div class="field">
              <label>Roll Number</label>
              <input name="rollNumber" [(ngModel)]="tdModel.rollNumber" required pattern="^[A-Z]{2,4}\\d{7}$" #tdRoll="ngModel" placeholder="CS2024001" />
              @if (tdRoll.invalid && tdRoll.touched) {
                <span class="err">Required; format like CS2024001.</span>
              }
            </div>
            <div class="field">
              <label>Name</label>
              <input name="name" [(ngModel)]="tdModel.name" required minlength="3" #tdName="ngModel" />
              @if (tdName.invalid && tdName.touched) {
                <span class="err">Name is required (min 3 characters).</span>
              }
            </div>
            <div class="field">
              <label>Email</label>
              <input name="email" type="email" [(ngModel)]="tdModel.email" required email #tdEmail="ngModel" />
              @if (tdEmail.invalid && tdEmail.touched) {
                <span class="err">Enter a valid email address.</span>
              }
            </div>
            <div class="field">
              <label>Department</label>
              <select name="department" [(ngModel)]="tdModel.department" required>
                <option>Computer Science</option><option>Electronics</option><option>Information Technology</option>
              </select>
            </div>
            <div class="field">
              <label>Year (1-4)</label>
              <input name="year" type="number" [(ngModel)]="tdModel.year" required min="1" max="4" #tdYear="ngModel" />
              @if (tdYear.invalid && tdYear.touched) {
                <span class="err">Year must be between 1 and 4.</span>
              }
            </div>
            <div class="field">
              <label>GPA (0-10)</label>
              <input name="gpa" type="number" step="0.1" [(ngModel)]="tdModel.gpa" required min="0" max="10" #tdGpa="ngModel" />
              @if (tdGpa.invalid && tdGpa.touched) {
                <span class="err">GPA must be between 0 and 10.</span>
              }
            </div>
            <button type="submit" [disabled]="tdForm.invalid">Submit (Template-Driven)</button>
          </form>
          @if (tdMessage) { <div [class]="tdError ? 'fail' : 'ok'">{{ tdMessage }}</div> }
        </section>

        <!-- REACTIVE FORM -->
        <section class="card">
          <h2 style="margin-top: 0">2. Reactive Form (FormBuilder)</h2>
          <form [formGroup]="reactiveForm" (ngSubmit)="submitReactive()" novalidate>
            <div class="field">
              <label>Roll Number</label>
              <input formControlName="rollNumber" placeholder="IT2024008" />
              @if (reactiveForm.get('rollNumber')?.invalid && reactiveForm.get('rollNumber')?.touched) {
                <span class="err">Required; pattern ^[A-Z]&#123;2,4&#125;\\d&#123;7&#125;$</span>
              }
            </div>
            <div class="field">
              <label>Name</label>
              <input formControlName="name" />
              @if (reactiveForm.get('name')?.invalid && reactiveForm.get('name')?.touched) {
                <span class="err">Required (min 3 characters).</span>
              }
            </div>
            <div class="field">
              <label>Email</label>
              <input type="email" formControlName="email" />
              @if (reactiveForm.get('email')?.invalid && reactiveForm.get('email')?.touched) {
                <span class="err">Enter a valid email address.</span>
              }
            </div>
            <div class="field">
              <label>Department</label>
              <select formControlName="department">
                <option>Computer Science</option><option>Electronics</option><option>Information Technology</option><option>Mechanical</option>
              </select>
            </div>
            <div class="field">
              <label>Year (1-4)</label>
              <input type="number" formControlName="year" />
              @if (reactiveForm.get('year')?.invalid && reactiveForm.get('year')?.touched) {
                <span class="err">Must be between 1 and 4.</span>
              }
            </div>
            <div class="field">
              <label>GPA (0-10)</label>
              <input type="number" step="0.1" formControlName="gpa" />
              @if (reactiveForm.get('gpa')?.invalid && reactiveForm.get('gpa')?.touched) {
                <span class="err">Must be between 0 and 10.</span>
              }
            </div>
            <button type="submit" [disabled]="reactiveForm.invalid">Submit (Reactive)</button>
          </form>
          @if (rxMessage) { <div [class]="rxError ? 'fail' : 'ok'">{{ rxMessage }}</div> }
        </section>
      </div>
    </main>
  `,
})
export class AppComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  tdModel = { rollNumber: '', name: '', email: '', department: 'Computer Science', year: 1, gpa: 8.0 };
  tdMessage = '';
  tdError = false;

  reactiveForm = this.fb.nonNullable.group({
    rollNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{2,4}\d{7}$/)]],
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    department: ['Computer Science', [Validators.required]],
    year: [1, [Validators.required, Validators.min(1), Validators.max(4)]],
    gpa: [8.0, [Validators.required, Validators.min(0), Validators.max(10)]],
  });
  rxMessage = '';
  rxError = false;

  submitTemplate(form: NgForm): void {
    if (form.invalid) return;
    this.http.post(API_URL, this.tdModel).subscribe({
      next: () => { this.tdError = false; this.tdMessage = 'Template-driven student saved to Spring Boot API!'; form.resetForm({ department: 'Computer Science', year: 1, gpa: 8.0 }); },
      error: (err) => { this.tdError = true; this.tdMessage = `API error (is Spring Boot running on :8080?): ${err.message}`; },
    });
  }

  submitReactive(): void {
    if (this.reactiveForm.invalid) return;
    this.http.post(API_URL, this.reactiveForm.getRawValue()).subscribe({
      next: () => { this.rxError = false; this.rxMessage = 'Reactive student saved to Spring Boot API!'; this.reactiveForm.reset({ department: 'Computer Science', year: 1, gpa: 8.0 }); },
      error: (err) => { this.rxError = true; this.rxMessage = `API error (is Spring Boot running on :8080?): ${err.message}`; },
    });
  }
}
