import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import StudentPage from './pages/StudentPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardLayout, { DashboardEnrolled, DashboardOverview } from './pages/DashboardPage.jsx';
import { useTheme } from './context/ThemeContext.jsx';

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app-shell ${theme}`}>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="enrollments" element={<DashboardEnrolled />} />
          </Route>
          <Route path="*" element={<div className="card"><h2>404 — Page Not Found</h2></div>} />
        </Routes>
      </main>
      <footer className="footer">Wipro TalentNext Phase 2 • Day 21 React Context & Router</footer>
    </div>
  );
}

export default App;
