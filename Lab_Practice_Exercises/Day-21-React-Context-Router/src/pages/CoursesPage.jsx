import { useStudents } from '../context/StudentContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function CoursesPage() {
  const { courses, enrolledCodes, toggleEnroll } = useStudents();
  const { isAuthenticated } = useAuth();

  return (
    <section>
      <h2>Courses Catalog</h2>
      {!isAuthenticated && <p>Log in to enroll or drop courses directly from your Student Dashboard.</p>}
      <div className="grid">
        {courses.map((c) => {
          const enrolled = enrolledCodes.includes(c.code);
          return (
            <div key={c.code} className="card">
              <span className="badge">{c.code}</span>
              <h3>{c.title}</h3>
              <p>{c.instructor} • {c.credits} credits</p>
              <button
                className={enrolled ? 'secondary' : ''}
                disabled={!isAuthenticated}
                onClick={() => toggleEnroll(c.code)}
              >
                {enrolled ? 'Enrolled (Drop)' : 'Enroll'}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CoursesPage;
