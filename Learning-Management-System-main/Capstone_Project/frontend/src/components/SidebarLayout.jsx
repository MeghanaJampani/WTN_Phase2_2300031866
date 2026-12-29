import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { getAvatarColor, getInitials, getRoleLabel } from '../utils/formatters';
import {
  IconAward,
  IconBook,
  IconClipboard,
  IconHelpCircle,
  IconHome,
  IconLayers,
  IconLogOut,
  IconMenu,
  IconMessage,
  IconShield,
  IconTrendingUp,
  IconUsers,
  IconX,
} from './Icons';

function getNavItems(role) {
  if (role === 'ADMIN') {
    return [
      { to: '/dashboard/admin', label: 'Admin Dashboard', icon: IconShield, end: true },
      { to: '/courses', label: 'All Courses', icon: IconBook },
      { to: '/assignments', label: 'Assignments', icon: IconClipboard },
      { to: '/quizzes', label: 'Quizzes', icon: IconHelpCircle },
      { to: '/certificates', label: 'Certificates', icon: IconAward },
      { to: '/feedback', label: 'Feedback', icon: IconMessage },
      { to: '/profile', label: 'Profile', icon: IconUsers },
    ];
  }
  if (role === 'INSTRUCTOR') {
    return [
      { to: '/dashboard/instructor', label: 'Instructor Dashboard', icon: IconLayers, end: true },
      { to: '/courses', label: 'Browse Courses', icon: IconBook },
      { to: '/assignments', label: 'Assignments', icon: IconClipboard },
      { to: '/quizzes', label: 'Quizzes', icon: IconHelpCircle },
      { to: '/certificates', label: 'Certificates', icon: IconAward },
      { to: '/feedback', label: 'Feedback', icon: IconMessage },
      { to: '/profile', label: 'Profile', icon: IconUsers },
    ];
  }
  return [
    { to: '/dashboard/student', label: 'Dashboard', icon: IconHome, end: true },
    { to: '/courses', label: 'Browse Courses', icon: IconBook },
    { to: '/enrollments', label: 'My Courses', icon: IconLayers },
    { to: '/assignments', label: 'Assignments', icon: IconClipboard },
    { to: '/quizzes', label: 'Quizzes', icon: IconHelpCircle },
    { to: '/progress', label: 'Learning Progress', icon: IconTrendingUp },
    { to: '/certificates', label: 'Certificates', icon: IconAward },
    { to: '/profile', label: 'Profile', icon: IconUsers },
  ];
}

export function SidebarLayout({ children }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const items = getNavItems(user?.role);

  const handleLogout = async () => {
    await logout();
    setDrawerOpen(false);
    toast.info('You have been logged out.');
    navigate('/login');
  };

  const sidebarContent = (
    <>
      <div className="d-flex align-items-center gap-2 px-2 pb-3 mb-3 border-bottom">
        <span
          className="lms-avatar"
          style={{ backgroundColor: getAvatarColor(user?.role) }}
        >
          {getInitials(user?.name)}
        </span>
        <div className="min-w-0">
          <div className="fw-semibold text-dark text-truncate" style={{ fontSize: '0.9rem' }}>
            {user?.name || 'Student'}
          </div>
          <div className="text-muted small">{getRoleLabel(user?.role)}</div>
        </div>
      </div>

      <nav className="flex-grow-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="lms-sidebar-link"
              onClick={() => setDrawerOpen(false)}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="pt-3 mt-3 border-top">
        <button
          type="button"
          onClick={handleLogout}
          className="lms-sidebar-link w-100 border-0 bg-transparent text-danger"
        >
          <IconLogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="lms-dashboard-shell">
      <aside className="lms-sidebar d-none d-lg-flex no-print">
        {sidebarContent}
      </aside>

      {drawerOpen && (
        <div className="lms-modal-backdrop d-lg-none justify-content-start p-0" onClick={() => setDrawerOpen(false)}>
          <div
            className="bg-white h-100 p-3 d-flex flex-column shadow-lg"
            style={{ width: 280, maxWidth: '85vw' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-end mb-2">
              <button
                type="button"
                className="btn btn-sm btn-lms-outline p-1"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close sidebar"
              >
                <IconX size={18} />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      <main className="lms-dashboard-main">
        <div className="d-lg-none mb-3 no-print">
          <button
            type="button"
            className="btn btn-sm btn-lms-outline rounded-pill d-inline-flex align-items-center gap-2 px-3"
            onClick={() => setDrawerOpen(true)}
          >
            <IconMenu size={16} />
            <span>Menu</span>
          </button>
        </div>
        {children}
      </main>
    </div>
  );
}
