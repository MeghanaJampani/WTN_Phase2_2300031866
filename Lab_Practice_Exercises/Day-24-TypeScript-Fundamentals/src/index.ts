import { Department, ScholarshipStudent, Student } from './models';

// 1. Variables & primitive types
const courseTitle: string = 'Wipro TalentNext Phase 2 - TypeScript';
const batchYear: number = 2026;
const isActive: boolean = true;
const departments: Department[] = ['CSE', 'ECE', 'IT', 'MECH'];

console.log(`=== ${courseTitle} (${batchYear}) | Active: ${isActive} ===`);
console.log('Departments:', departments.join(', '));

// 2. Typed functions
function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}

function getTopStudent(list: Student[]): Student | undefined {
  let top: Student | undefined = list[0];
  for (let i = 1; i < list.length; i++) {
    if (top && list[i].calculateAverage() > top.calculateAverage()) {
      top = list[i];
    }
  }
  return top;
}

function countByDepartment(list: Student[], dept: Department): number {
  let count = 0;
  for (const s of list) {
    if (s.department === dept) count++;
  }
  return count;
}

// 3. Array of Student & ScholarshipStudent objects
const students: Student[] = [
  new Student(1, 'Aarav Sharma', 'aarav@university.edu', 'CS2024001', 'CSE', 3, [88, 92, 85]),
  new ScholarshipStudent(2, 'Diya Patel', 'diya@university.edu', 'EC2024002', 'ECE', 2, [94, 91, 95], 50000),
  new Student(3, 'Rohan Verma', 'rohan@university.edu', 'CS2024003', 'CSE', 4, [74, 68, 79]),
  new ScholarshipStudent(4, 'Ananya Iyer', 'ananya@university.edu', 'IT2024004', 'IT', 1, [96, 93, 90], 75000),
  new Student(5, 'Karthik Reddy', 'karthik@university.edu', 'ME2024005', 'MECH', 3, [52, 48, 55]),
];

// 4. Display all students (loops + polymorphism)
console.log('\n--- Student Records ---');
students.forEach((student, index) => {
  console.log(`${index + 1}. ${student.getSummary()}`);
});

// 5. Conditions & summary calculations
const topper = getTopStudent(students);
console.log('\n--- Analytics ---');
if (topper) {
  console.log(`Top Performer: ${topper.name} (${formatPercentage(topper.calculateAverage())})`);
}

for (const dept of departments) {
  console.log(`Department ${dept}: ${countByDepartment(students, dept)} student(s)`);
}

const passedCount = students.filter((s) => s.isPassed()).length;
console.log(`Passed: ${passedCount}/${students.length}`);
