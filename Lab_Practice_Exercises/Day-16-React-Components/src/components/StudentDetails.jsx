function StudentDetails({ student }) {
  if (!student) return null;
  return (
    <section className="details">
      <h2 style={{ marginTop: 0 }}>Selected Student Details</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Roll Number:</strong> {student.rollNumber}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Academic Year:</strong> Year {student.year}</p>
      <p><strong>GPA:</strong> {student.gpa} / 10</p>
    </section>
  );
}
export default StudentDetails;
