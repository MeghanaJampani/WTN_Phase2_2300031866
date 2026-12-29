function StudentList({ students }) {
  return (
    <div>
      <h3 style={{ marginTop: 4 }}>Student List</h3>
      <ul>
        {students.map((s) => (
          <li key={s.id}>{s.name} — {s.department} (GPA: {s.gpa})</li>
        ))}
      </ul>
    </div>
  );
}
export default StudentList;
