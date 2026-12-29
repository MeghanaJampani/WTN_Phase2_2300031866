function StudentCard({ student, isSelected, onSelect }) {
  return (
    <article className={`card ${isSelected ? 'active' : ''}`} onClick={() => onSelect(student)}>
      <h3 style={{ marginTop: 0 }}>{student.name}</h3>
      <p><strong>Roll No:</strong> {student.rollNumber}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>GPA:</strong> {student.gpa}</p>
    </article>
  );
}
export default StudentCard;
