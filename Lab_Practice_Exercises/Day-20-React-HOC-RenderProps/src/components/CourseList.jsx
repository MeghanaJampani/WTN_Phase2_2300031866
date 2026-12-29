function CourseList({ courses }) {
  return (
    <div>
      <h3 style={{ marginTop: 4 }}>Course List</h3>
      <ul>
        {courses.map((c) => (
          <li key={c.code}>{c.code}: {c.title} ({c.credits} credits)</li>
        ))}
      </ul>
    </div>
  );
}
export default CourseList;
