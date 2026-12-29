import { useStudents } from '../context/StudentContext.jsx';

function StudentPage() {
  const { students } = useStudents();
  return (
    <section>
      <h2>Students Directory (Shared via StudentContext)</h2>
      <div className="grid">
        {students.map((s) => (
          <div key={s.id} className="card">
            <h3 style={{ marginTop: 0 }}>{s.name}</h3>
            <p><strong>Roll No:</strong> {s.rollNumber}</p>
            <p><strong>Department:</strong> {s.department}</p>
            <p><strong>Year:</strong> {s.year} | <strong>GPA:</strong> {s.gpa}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudentPage;
