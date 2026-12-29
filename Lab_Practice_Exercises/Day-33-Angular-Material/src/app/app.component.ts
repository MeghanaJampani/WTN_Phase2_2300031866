import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { StudentDialogComponent } from './components/student-dialog.component';
import { Student, StudentRestService } from './services/student-rest.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
  ],
  template: `
    <div class="shell">
      <mat-toolbar color="primary">
        <button mat-button (click)="sidenavOpen = !sidenavOpen" style="color: #fff">☰ Menu</button>
        <span style="margin-left: 8px">Student Management Dashboard — Angular Material (Day 33)</span>
        <span class="spacer"></span>
        <button mat-raised-button (click)="openDialog()">+ Add Student</button>
      </mat-toolbar>

      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav mode="side" [(opened)]="sidenavOpen" class="sidenav">
          <mat-nav-list>
            <a mat-list-item (click)="activeView = 'dashboard'">Dashboard Overview</a>
            <a mat-list-item (click)="activeView = 'students'">Students Table</a>
            <a mat-list-item (click)="loadFromApi()">Refresh REST API</a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content class="content">
          @if (apiNotice) {
            <div class="alert-bar">{{ apiNotice }}</div>
          }

          <div class="kpi-grid">
            <div class="kpi-card"><div>Total Students</div><div class="kpi-val">{{ dataSource.data.length }}</div></div>
            <div class="kpi-card"><div>Average GPA</div><div class="kpi-val">{{ avgGpa }}</div></div>
            <div class="kpi-card"><div>Active View</div><div class="kpi-val" style="font-size: 1.2rem">{{ activeView }}</div></div>
          </div>

          <div class="toolbar-row">
            <mat-form-field appearance="outline" style="width: 320px">
              <mat-label>Filter students</mat-label>
              <input matInput (keyup)="applyFilter($event)" placeholder="Name, roll number, department..." />
            </mat-form-field>
            <button mat-raised-button color="primary" (click)="openDialog()">Register Student</button>
          </div>

          <table mat-table [dataSource]="dataSource" matSort class="full-width mat-elevation-z2" style="background: #fff">
            <ng-container matColumnDef="rollNumber">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Roll No</th>
              <td mat-cell *matCellDef="let s">{{ s.rollNumber }}</td>
            </ng-container>
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
              <td mat-cell *matCellDef="let s">{{ s.name }}</td>
            </ng-container>
            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Email</th>
              <td mat-cell *matCellDef="let s">{{ s.email }}</td>
            </ng-container>
            <ng-container matColumnDef="department">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th>
              <td mat-cell *matCellDef="let s">{{ s.department }}</td>
            </ng-container>
            <ng-container matColumnDef="gpa">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>GPA</th>
              <td mat-cell *matCellDef="let s">{{ s.gpa }}</td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let s">
                <button mat-button color="primary" (click)="openDialog(s)">Edit</button>
                <button mat-button color="warn" (click)="deleteStudent(s)">Delete</button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
          </table>

          <mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons></mat-paginator>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly api = inject(StudentRestService);
  private readonly dialog = inject(MatDialog);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  sidenavOpen = true;
  activeView = 'dashboard';
  apiNotice = '';
  displayedColumns = ['rollNumber', 'name', 'email', 'department', 'gpa', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);

  ngOnInit(): void {
    this.loadFromApi();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  get avgGpa(): string {
    if (!this.dataSource.data.length) return '0.00';
    const sum = this.dataSource.data.reduce((acc, s) => acc + Number(s.gpa || 0), 0);
    return (sum / this.dataSource.data.length).toFixed(2);
  }

  loadFromApi(): void {
    this.api.getAll().subscribe({
      next: (students) => {
        this.dataSource.data = students;
        this.apiNotice = '';
      },
      error: () => {
        this.apiNotice = 'Spring Boot REST API (http://localhost:8080/api/students) not reachable. Showing local preview records until backend is started.';
        this.dataSource.data = [
          { id: 1, rollNumber: 'CS2024001', name: 'Aarav Sharma', email: 'aarav@university.edu', department: 'Computer Science', year: 3, gpa: 8.9 },
          { id: 2, rollNumber: 'EC2024002', name: 'Diya Patel', email: 'diya@university.edu', department: 'Electronics', year: 2, gpa: 9.1 },
          { id: 3, rollNumber: 'IT2024003', name: 'Ananya Iyer', email: 'ananya@university.edu', department: 'Information Technology', year: 4, gpa: 9.3 },
          { id: 4, rollNumber: 'ME2024004', name: 'Karthik Reddy', email: 'karthik@university.edu', department: 'Mechanical', year: 3, gpa: 7.8 },
          { id: 5, rollNumber: 'CS2024005', name: 'Rohan Verma', email: 'rohan@university.edu', department: 'Computer Science', year: 4, gpa: 8.4 },
        ];
      },
    });
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  openDialog(student?: Student): void {
    const ref = this.dialog.open(StudentDialogComponent, { data: student ?? null });
    ref.afterClosed().subscribe((result: Student | undefined) => {
      if (!result) return;
      if (result.id) {
        this.api.update(result.id, result).subscribe({
          next: () => this.loadFromApi(),
          error: () => {
            this.dataSource.data = this.dataSource.data.map((s) => (s.id === result.id ? result : s));
          },
        });
      } else {
        this.api.create(result).subscribe({
          next: () => this.loadFromApi(),
          error: () => {
            const nextId = Math.max(0, ...this.dataSource.data.map((s) => s.id ?? 0)) + 1;
            this.dataSource.data = [...this.dataSource.data, { ...result, id: nextId }];
          },
        });
      }
    });
  }

  deleteStudent(student: Student): void {
    if (!student.id) return;
    this.api.delete(student.id).subscribe({
      next: () => this.loadFromApi(),
      error: () => {
        this.dataSource.data = this.dataSource.data.filter((s) => s.id !== student.id);
      },
    });
  }
}
