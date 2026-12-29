import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function HomePage() {
  const { isAuthenticated, user } = useAuth();
  return (
    <section className="card">
      <span className="badge">Wipro TalentNext Phase 2 • Day 21</span>
      <h1>Welcome to the Student Management Portal</h1>
      <p>
        This app demonstrates <strong>React Router</strong> navigation, global state via the{' '}
        <strong>Context API</strong> (Theme, Auth, Student/Course data), and{' '}
        <strong>Protected Routes</strong> for the Student Dashboard.
      </p>
      {isAuthenticated ? (
        <p>Signed in as <strong>{user.name}</strong> ({user.email}). <Link to="/dashboard">Open your Dashboard →</Link></p>
      ) : (
        <p>
          Try visiting <Link to="/dashboard">Dashboard</Link> directly — you will be redirected to{' '}
          <Link to="/login">Login</Link> until authenticated.
        </p>
      )}
    </section>
  );
}

export default HomePage;
