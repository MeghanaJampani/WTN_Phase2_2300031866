function Welcome() {
  const student = {
    name: 'Aarav Sharma',
    rollNumber: 'CS2024001',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    email: 'aarav.sharma@university.edu',
    gpa: 8.9,
  };

  return (
    <section className="card">
      <span className="badge">Wipro TalentNext Phase 2 • Day 15</span>
      <h1>Welcome, {student.name}!</h1>
      <p>Your React + Vite environment is configured and running properly.</p>

      <div className="grid">
        <div className="item"><span className="label">Roll Number</span><strong>{student.rollNumber}</strong></div>
        <div className="item"><span className="label">Department</span><strong>{student.department}</strong></div>
        <div className="item"><span className="label">Academic Year</span><strong>{student.year}</strong></div>
        <div className="item"><span className="label">GPA</span><strong>{student.gpa} / 10</strong></div>
        <div className="item" style={{ gridColumn: '1 / -1' }}><span className="label">Email</span><strong>{student.email}</strong></div>
      </div>
    </section>
  );
}

export default Welcome;
