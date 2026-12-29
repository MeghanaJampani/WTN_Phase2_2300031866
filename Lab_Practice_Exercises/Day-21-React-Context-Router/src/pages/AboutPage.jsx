function AboutPage() {
  return (
    <section className="card">
      <h2>About This Lab (Day 21)</h2>
      <ul>
        <li>Pages implemented: Home, Students, Courses, About, Login, and Protected Student Dashboard.</li>
        <li>Contexts implemented: <code>AuthContext</code>, <code>ThemeContext</code>, and <code>StudentContext</code>.</li>
        <li>Route guard: <code>ProtectedRoute</code> redirects unauthenticated users to <code>/login</code>.</li>
      </ul>
    </section>
  );
}

export default AboutPage;
