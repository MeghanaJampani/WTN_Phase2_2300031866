import { useState } from 'react';
import StudentCard from './StudentCard.jsx';

const STUDENTS = [
  { id: 1, name: 'Aarav Sharma', rollNumber: 'CS2024001', department: 'Computer Science', gpa: 8.9 },
  { id: 2, name: 'Diya Patel', rollNumber: 'EC2024002', department: 'Electronics', gpa: 9.1 },
  { id: 3, name: 'Rohan Verma', rollNumber: 'CS2024003', department: 'Computer Science', gpa: 8.4 },
  { id: 4, name: 'Ananya Iyer', rollNumber: 'IT2024004', department: 'Information Technology', gpa: 9.3 },
  { id: 5, name: 'Karthik Reddy', rollNumber: 'ME2024005', department: 'Mechanical', gpa: 7.8 },
];

function StudentSearch() {
  const [query, setQuery] = useState('');
  const filtered = STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase()) ||
      s.rollNumber.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Exercise 1 & 4: StudentCard Props & Search (useState)</h2>
      <input
        type="search"
        placeholder="Search by name, roll number, or department..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: '100%', maxWidth: 400 }}
      />
      <div className="grid">
        {filtered.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))}
      </div>
      {filtered.length === 0 && <p>No matching students found.</p>}
    </section>
  );
}
export default StudentSearch;
