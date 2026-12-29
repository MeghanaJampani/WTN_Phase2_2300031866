export type Department = 'CSE' | 'ECE' | 'IT' | 'MECH';

export interface IPerson {
  id: number;
  name: string;
  email: string;
  getSummary(): string;
}

export interface IAcademicRecord {
  rollNumber: string;
  department: Department;
  year: number;
  marks: number[];
  calculateAverage(): number;
  getGrade(): string;
}

export class Person implements IPerson {
  constructor(
    public id: number,
    public name: string,
    public email: string
  ) {}

  getSummary(): string {
    return `[#${this.id}] ${this.name} <${this.email}>`;
  }
}

export class Student extends Person implements IAcademicRecord {
  constructor(
    id: number,
    name: string,
    email: string,
    public rollNumber: string,
    public department: Department,
    public year: number,
    public marks: number[]
  ) {
    super(id, name, email);
  }

  calculateAverage(): number {
    if (this.marks.length === 0) return 0;
    let total = 0;
    for (const mark of this.marks) {
      total += mark;
    }
    return Number((total / this.marks.length).toFixed(2));
  }

  getGrade(): string {
    const avg = this.calculateAverage();
    if (avg >= 90) return 'A+';
    if (avg >= 80) return 'A';
    if (avg >= 70) return 'B';
    if (avg >= 60) return 'C';
    if (avg >= 50) return 'D';
    return 'F';
  }

  isPassed(): boolean {
    return this.marks.every((m) => m >= 40) && this.calculateAverage() >= 40;
  }

  override getSummary(): string {
    const status = this.isPassed() ? 'PASS' : 'FAIL';
    return `${super.getSummary()} | ${this.rollNumber} | ${this.department} Y${this.year} | Avg: ${this.calculateAverage()}% | Grade: ${this.getGrade()} (${status})`;
  }
}

export class ScholarshipStudent extends Student {
  constructor(
    id: number,
    name: string,
    email: string,
    rollNumber: string,
    department: Department,
    year: number,
    marks: number[],
    public scholarshipAmount: number
  ) {
    super(id, name, email, rollNumber, department, year, marks);
  }

  override getSummary(): string {
    return `${super.getSummary()} | Scholarship: INR ${this.scholarshipAmount.toLocaleString('en-IN')}`;
  }
}
