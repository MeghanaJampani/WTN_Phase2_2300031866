import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';

export function DashboardOverview() {
  const { user } = useAuth();
  const { enrolledCodes } = useStudents();
  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Dashboard Overview</h3>
      <p><strong>Welcome:</strong> {user.name} ({user.rollNumber})</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Active Course Enrollments:</strong> {enrolledCodes.length}</p>
    </div>
  );
}

export function DashboardEnrolled() {
  const { courses, enrolledCodes, toggleEnroll } = useStudents();
  const myCourses = courses.filter((c) => enrolledCodes.includes(c.code));
  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>My Enrolled Courses</h3>
      {myCourses.length === 0 ? (
        <p>You are not enrolled in any courses yet.</p>
      ) : (
        <ul>
          {myCourses.map((c) => (
            <li key={c.code} style={{ marginBottom: 8 }}>
              <strong>{c.code}</strong> — {c.title} ({c.credits} cr){' '}
              <button className="secondary" style={{ marginLeft: 8 }} onClick={() => toggleEnroll(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DashboardLayout() {
  return (
    <section>
      <h2>Protected Student Dashboard</h2>
      <div className="nav-links" style={{ marginBottom: 16 }}>
        <NavLink to="/dashboard" end style={{ color: '#1d4ed8', background: '#dbeafe' }}>Overview</NavLink>
        <NavLink to="/dashboard/enrollments" style={{ color: '#1d4ed8', background: '#dbeafe' }}>My Enrollments</NavLink>
      </div>
      <Outlet />
    </section>
  );
}

export default DashboardLayout;
