import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import {
  DemoBanner,
  Footer,
  Navbar,
  ProtectedRoute,
  ToastStack,
} from './components';
import {
  AdminDashboard,
  InstructorDashboard,
  StudentDashboard,
} from './dashboards';
import {
  AssignmentsPage,
  CertificatesPage,
  CourseDetailsPage,
  CourseListingPage,
  FeedbackPage,
  HomePage,
  LearningMaterialsPage,
  LoginPage,
  MyEnrollmentsPage,
  NotFoundPage,
  ProfilePage,
  ProgressPage,
  QuizAttemptPage,
  QuizzesPage,
  RegisterPage,
  UnauthorizedPage,
} from './pages';
import { useAuth } from './context/useAuth';
import { getDashboardPath } from './utils/formatters';

function DashboardRedirect() {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={getDashboardPath(user.role)} replace />;
}

function EnrollRedirect() {
  const { courseId } = useParams();
  return <Navigate to={`/courses/${courseId}`} replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="d-flex flex-column min-vh-100">
            <DemoBanner />
            <Navbar />
            <div className="flex-grow-1">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/courses" element={<CourseListingPage />} />
                <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
                <Route path="/unauthorized" element={<UnauthorizedPage />} />

                {/* Generic dashboard redirect */}
                <Route path="/dashboard" element={<DashboardRedirect />} />

                {/* Role-based Dashboards */}
                <Route
                  path="/dashboard/student"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT', 'ADMIN']}>
                      <StudentDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/instructor"
                  element={
                    <ProtectedRoute allowedRoles={['INSTRUCTOR', 'ADMIN']}>
                      <InstructorDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/admin"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Protected LMS Feature Pages */}
                {/* Payment/checkout removed — redirect to free course details */}
                <Route path="/enroll/:courseId" element={<EnrollRedirect />} />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/enrollments"
                  element={
                    <ProtectedRoute>
                      <MyEnrollmentsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/courses/:courseId/learn"
                  element={
                    <ProtectedRoute>
                      <LearningMaterialsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/assignments"
                  element={
                    <ProtectedRoute>
                      <AssignmentsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quizzes"
                  element={
                    <ProtectedRoute>
                      <QuizzesPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quizzes/:quizId"
                  element={
                    <ProtectedRoute>
                      <QuizAttemptPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/progress"
                  element={
                    <ProtectedRoute>
                      <ProgressPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/certificates"
                  element={
                    <ProtectedRoute>
                      <CertificatesPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/feedback"
                  element={
                    <ProtectedRoute>
                      <FeedbackPage />
                    </ProtectedRoute>
                  }
                />

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
            <Footer />
            <ToastStack />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
