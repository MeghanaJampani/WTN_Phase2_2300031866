function StudentCard({ name, rollNumber, department, gpa }) {
  return (
    <div className="card">
      <h4 style={{ margin: '0 0 6px' }}>{name}</h4>
      <div>Roll: {rollNumber}</div>
      <div>Dept: {department}</div>
      <div>GPA: <strong>{gpa}</strong></div>
    </div>
  );
}
export default StudentCard;
