import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Student } from '../services/student-rest.service';

@Component({
  selector: 'app-student-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Student' : 'Add New Student' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline">
          <mat-label>Roll Number</mat-label>
          <input matInput formControlName="rollNumber" placeholder="CS2024010" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Full Name</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Department</mat-label>
          <input matInput formControlName="department" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Year (1-4)</mat-label>
          <input matInput type="number" formControlName="year" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>GPA (0-10)</mat-label>
          <input matInput type="number" step="0.1" formControlName="gpa" />
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="save()">
        {{ data ? 'Update' : 'Create' }}
      </button>
    </mat-dialog-actions>
  `,
})
export class StudentDialogComponent {
  readonly data = inject<Student | null>(MAT_DIALOG_DATA, { optional: true });
  private readonly dialogRef = inject(MatDialogRef<StudentDialogComponent>);
  private readonly fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    rollNumber: [this.data?.rollNumber ?? '', [Validators.required]],
    name: [this.data?.name ?? '', [Validators.required, Validators.minLength(2)]],
    email: [this.data?.email ?? '', [Validators.required, Validators.email]],
    department: [this.data?.department ?? 'Computer Science', [Validators.required]],
    year: [this.data?.year ?? 1, [Validators.required, Validators.min(1), Validators.max(4)]],
    gpa: [this.data?.gpa ?? 8.0, [Validators.required, Validators.min(0), Validators.max(10)]],
  });

  save(): void {
    if (this.form.valid) {
      this.dialogRef.close({ ...this.data, ...this.form.getRawValue() });
    }
  }
}
