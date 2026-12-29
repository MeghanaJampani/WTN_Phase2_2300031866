import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  rollNumber: string;
  name: string;
  email: string;
  department: string;
  gpa: number;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private nextId = 5;
  private students: Student[] = [
    { id: 1, rollNumber: 'CS2024001', name: 'Aarav Sharma', email: 'aarav@university.edu', department: 'CSE', gpa: 8.9 },
    { id: 2, rollNumber: 'EC2024002', name: 'Diya Patel', email: 'diya@university.edu', department: 'ECE', gpa: 9.1 },
    { id: 3, rollNumber: 'IT2024003', name: 'Ananya Iyer', email: 'ananya@university.edu', department: 'IT', gpa: 9.3 },
    { id: 4, rollNumber: 'ME2024004', name: 'Karthik Reddy', email: 'karthik@university.edu', department: 'MECH', gpa: 7.8 },
  ];

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): Student {
    const created: Student = { id: this.nextId++, ...student };
    this.students = [...this.students, created];
    return created;
  }

  updateStudent(id: number, updated: Omit<Student, 'id'>): Student | undefined {
    const exists = this.students.some((s) => s.id === id);
    if (!exists) return undefined;
    const replacement: Student = { id, ...updated };
    this.students = this.students.map((s) => (s.id === id ? replacement : s));
    return replacement;
  }

  deleteStudent(id: number): boolean {
    const before = this.students.length;
    this.students = this.students.filter((s) => s.id !== id);
    return this.students.length < before;
  }
}
