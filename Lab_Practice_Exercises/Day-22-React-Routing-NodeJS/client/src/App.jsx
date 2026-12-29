import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useParams } from 'react-router-dom';

const FALLBACK_STUDENTS = [
  { id: 1, rollNumber: 'CS2024001', name: 'Aarav Sharma', email: 'aarav.sharma@university.edu', department: 'Computer Science', year: 3, gpa: 8.9, marks: [{ subject: 'Java & Spring Boot', score: 92 }, { subject: 'React JS', score: 88 }] },
  { id: 2, rollNumber: 'EC2024002', name: 'Diya Patel', email: 'diya.patel@university.edu', department: 'Electronics', year: 2, gpa: 9.1, marks: [{ subject: 'DSP', score: 94 }, { subject: 'Web Development', score: 90 }] },
];

const API_BASE = 'http://localhost:5000/api/students';

function Home() {
  return (
    <section className="panel">
      <h1 style={{ marginTop: 0 }}>Day 22 — React Nested/Dynamic Routing & Node.js HTTP Server</h1>
      <p>Navigate to <Link to="/students">/students</Link> to explore nested routes:</p>
      <ul>
        <li><code>/students</code> — Parent layout with live sidebar</li>
        <li><code>/students/:id</code> — Dynamic student profile</li>
        <li><code>/students/:id/marks</code> — Nested marks sub-route</li>
      </ul>
      <p>Data loads from the Node.js HTTP server at <code>{API_BASE}</code> (with offline fallback if not started).</p>
    </section>
  );
}

function StudentsLayout({ students, source }) {
  return (
    <div className="layout">
      <aside className="panel">
        <h3 style={{ marginTop: 0 }}>Students ({source})</h3>
        {students.map((s) => (
          <NavLink key={s.id} to={`/students/${s.id}`} className="student-link">
            <strong>{s.name}</strong>
            <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{s.rollNumber} • {s.department}</div>
          </NavLink>
        ))}
      </aside>
      <section className="panel">
        <Outlet />
      </section>
    </div>
  );
}

function StudentDetailLayout({ students }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));
  if (!student) return <p>Student ID <strong>{id}</strong> not found.</p>;

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>{student.name}</h2>
      <div className="tabs">
        <NavLink to={`/students/${student.id}`} end>Profile</NavLink>
        <NavLink to={`/students/${student.id}/marks`}>Marks</NavLink>
      </div>
      <Outlet context={{ student }} />
    </div>
  );
}

function StudentProfile({ students }) {
  const { id } = useParams();
  const s = students.find((st) => st.id === Number(id));
  if (!s) return null;
  return (
    <div>
      <p><strong>Roll Number:</strong> {s.rollNumber}</p>
      <p><strong>Email:</strong> {s.email}</p>
      <p><strong>Department:</strong> {s.department}</p>
      <p><strong>Year:</strong> {s.year} | <strong>GPA:</strong> {s.gpa}</p>
    </div>
  );
}

function StudentMarks({ students }) {
  const { id } = useParams();
  const s = students.find((st) => st.id === Number(id));
  if (!s) return null;
  return (
    <table>
      <thead><tr><th>Subject</th><th>Score</th></tr></thead>
      <tbody>
        {(s.marks || []).map((m) => (
          <tr key={m.subject}><td>{m.subject}</td><td>{m.score} / 100</td></tr>
        ))}
      </tbody>
    </table>
  );
}

function App() {
  const [students, setStudents] = useState(FALLBACK_STUDENTS);
  const [source, setSource] = useState('loading...');

  useEffect(() => {
    fetch(API_BASE)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status))))
      .then((data) => {
        setStudents(data);
        setSource('Node.js API');
      })
      .catch(() => setSource('local fallback'));
  }, []);

  return (
    <>
      <nav>
        <strong>Day 22 Portal</strong>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/students">Students</NavLink>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<StudentsLayout students={students} source={source} />}>
            <Route index element={<p>Select a student from the sidebar to inspect dynamic and nested routes.</p>} />
            <Route path=":id" element={<StudentDetailLayout students={students} />}>
              <Route index element={<StudentProfile students={students} />} />
              <Route path="marks" element={<StudentMarks students={students} />} />
            </Route>
          </Route>
          <Route path="*" element={<div className="panel"><h2>404 — Not Found</h2></div>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
