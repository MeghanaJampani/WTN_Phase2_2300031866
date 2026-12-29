import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/lms-hero.jpg';
import {
  CourseCard,
  IconArrowRight,
  IconAward,
  IconBook,
  IconCheckCircle,
  IconClipboard,
  IconTrendingUp,
  LoadingSpinner,
} from '../components';
import { courseService, enrollmentService } from '../services';
import { useAuth } from '../context/useAuth';

export function HomePage() {
  const { user, isAuthenticated } = useAuth();
  const [popular, setPopular] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      courseService.getAllCourses({ status: 'PUBLISHED', sort: 'popular' }),
      user ? enrollmentService.getEnrollmentsByUser(user.id) : Promise.resolve([]),
    ])
      .then(([list, enrollments]) => {
        if (!active) return;
        setPopular(list.slice(0, 3));
        setEnrolledIds(new Set(enrollments.map((e) => Number(e.courseId))));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleEnrolled = (courseId) => {
    setEnrolledIds((prev) => new Set([...prev, Number(courseId)]));
  };

  const benefits = [
    {
      icon: IconBook,
      title: '100% Free Courses',
      desc: 'Every course, lesson, and study resource is completely free for students with instant enrollment.',
    },
    {
      icon: IconClipboard,
      title: 'Assignments & Quizzes',
      desc: 'Practice what you learn with guided assignments, timed quizzes, and instant score feedback.',
    },
    {
      icon: IconTrendingUp,
      title: 'Simple Progress Tracking',
      desc: 'Track completed lessons and course progress cleanly from your personal Student Dashboard.',
    },
    {
      icon: IconAward,
      title: 'Free Verified Certificates',
      desc: 'Earn a printable completion certificate at zero cost as soon as you finish a course.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-bottom py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="lms-badge lms-badge-primary mb-3 px-3 py-2">
                <IconCheckCircle size={14} />
                100% Free for Students
              </span>

              <h1
                className="display-5 fw-bold text-dark mb-2"
                style={{ letterSpacing: '-0.025em', lineHeight: 1.15 }}
              >
                Learning Management System
              </h1>

              <p className="fs-4 fw-semibold text-primary mb-3">
                Learn New Skills. Build Your Future.
              </p>

              <p className="text-muted fs-6 mb-4" style={{ lineHeight: 1.7, maxWidth: 520 }}>
                Welcome to LearnSphere — a clean, modern online learning platform designed for
                students and instructors. Browse free courses, enroll with one click, complete
                lessons and quizzes, and earn free certificates.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link
                  to={isAuthenticated ? '/courses' : '/login'}
                  className="btn btn-lg btn-lms-primary rounded-pill px-4 d-inline-flex align-items-center gap-2"
                >
                  <span>Get Started</span>
                  <IconArrowRight size={18} />
                </Link>
                <Link
                  to="/courses"
                  className="btn btn-lg btn-lms-outline rounded-pill px-4"
                >
                  Browse Courses
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="rounded-4 overflow-hidden border shadow-sm bg-light">
                <img
                  src={heroImage}
                  alt="Students and mentor learning together on laptops in a bright study space"
                  className="w-100 h-auto d-block"
                  style={{ objectFit: 'cover', maxHeight: 420 }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-5" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container py-2">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div>
              <span className="lms-badge lms-badge-primary mb-2">Popular Courses</span>
              <h2 className="fw-bold text-dark mb-1">Start Learning for Free</h2>
              <p className="text-muted mb-0">
                Enroll instantly in top-rated courses with no fees or checkout steps.
              </p>
            </div>
            <Link
              to="/courses"
              className="btn btn-lms-outline rounded-pill px-4 d-inline-flex align-items-center gap-2"
            >
              <span>View All Courses</span>
              <IconArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner label="Loading popular courses..." />
          ) : (
            <div className="row g-4">
              {popular.map((course) => (
                <div key={course.id} className="col-md-6 col-lg-4">
                  <CourseCard
                    course={course}
                    enrolled={enrolledIds.has(Number(course.id))}
                    onEnrolled={handleEnrolled}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us / About Us */}
      <section id="about" className="py-5 bg-white border-top">
        <div className="container py-2">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 600 }}>
            <span className="lms-badge lms-badge-primary mb-2">About Us</span>
            <h2 className="fw-bold text-dark mb-2">Why Choose Us</h2>
            <p className="text-muted mb-0">
              Built to make quality education simple, accessible, and completely free.
            </p>
          </div>

          <div className="row g-4">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="col-md-6 col-lg-3">
                  <div className="lms-card p-4 h-100 text-center">
                    <div
                      className="lms-stat-icon mx-auto mb-3"
                      style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="h6 fw-bold text-dark mb-2">{item.title}</h3>
                    <p className="text-muted small mb-0" style={{ lineHeight: 1.65 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
