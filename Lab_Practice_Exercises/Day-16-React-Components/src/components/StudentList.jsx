import StudentCard from './StudentCard.jsx';

function StudentList({ students, selectedId, onSelect }) {
  return (
    <section>
      <h2>Student Directory ({students.length} Records)</h2>
      <div className="grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            isSelected={student.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
export default StudentList;
