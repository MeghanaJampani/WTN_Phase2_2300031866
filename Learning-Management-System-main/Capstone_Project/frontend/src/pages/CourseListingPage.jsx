import { useEffect, useState } from 'react';
import {
  CourseCard,
  EmptyState,
  IconSearch,
  LoadingSpinner,
} from '../components';
import { COURSE_CATEGORIES, COURSE_LEVELS, courseService, enrollmentService } from '../services';
import { useAuth } from '../context/useAuth';

export function CourseListingPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [enrollMap, setEnrollMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    category: 'ALL',
    level: 'ALL',
    sort: 'popular',
  });

  useEffect(() => {
    let active = true;
    const statusFilter = user?.role === 'ADMIN' || user?.role === 'INSTRUCTOR' ? 'ALL' : 'PUBLISHED';

    Promise.all([
      courseService.getAllCourses({ ...filters, status: statusFilter }),
      user ? enrollmentService.getEnrollmentsByUser(user.id) : Promise.resolve([]),
    ])
      .then(([courseList, enrollments]) => {
        if (!active) return;
        setCourses(courseList);
        const map = {};
        enrollments.forEach((e) => {
          map[e.courseId] = e.progress;
        });
        setEnrollMap(map);
        setError('');
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load courses.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filters, user]);

  const handleEnrolled = (courseId) => {
    setEnrollMap((prev) => ({ ...prev, [courseId]: 0 }));
  };

  const resetFilters = () =>
    setFilters({ search: '', category: 'ALL', level: 'ALL', sort: 'popular' });

  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <span className="lms-badge lms-badge-primary mb-2">100% Free Course Catalog</span>
          <h1 className="h2 fw-bold text-dark mb-1">Browse Courses</h1>
          <p className="text-muted mb-0">
            Every course is completely free. Click Enroll Now to start learning immediately.
          </p>
        </div>
        <div className="small text-muted fw-medium tabular-nums">
          {courses.length} free course{courses.length === 1 ? '' : 's'}
        </div>
      </div>

      {/* Filters bar */}
      <div className="lms-card p-3 p-md-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label htmlFor="course-search" className="form-label small fw-medium">
              Search courses
            </label>
            <div className="position-relative">
              <span
                className="position-absolute top-50 translate-middle-y text-muted"
                style={{ left: 12, pointerEvents: 'none' }}
              >
                <IconSearch size={16} />
              </span>
              <input
                id="course-search"
                type="search"
                className="form-control ps-5"
                placeholder="Search by title, topic, or instructor..."
                value={filters.search}
                onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
              />
            </div>
          </div>

          <div className="col-6 col-md-3">
            <label htmlFor="filter-cat" className="form-label small fw-medium">
              Category
            </label>
            <select
              id="filter-cat"
              className="form-select"
              value={filters.category}
              onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))}
            >
              <option value="ALL">All Categories</option>
              {COURSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-2">
            <label htmlFor="filter-level" className="form-label small fw-medium">
              Level
            </label>
            <select
              id="filter-level"
              className="form-select"
              value={filters.level}
              onChange={(e) => setFilters((p) => ({ ...p, level: e.target.value }))}
            >
              <option value="ALL">All Levels</option>
              {COURSE_LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-2">
            <label htmlFor="filter-sort" className="form-label small fw-medium">
              Sort by
            </label>
            <select
              id="filter-sort"
              className="form-select"
              value={filters.sort}
              onChange={(e) => setFilters((p) => ({ ...p, sort: e.target.value }))}
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading free courses..." />
      ) : courses.length === 0 ? (
        <EmptyState
          title="No matching courses found"
          description="Try adjusting your search keywords or clearing your active filters."
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="row g-4">
          {courses.map((course) => {
            const isEnrolled = Object.prototype.hasOwnProperty.call(enrollMap, course.id);
            return (
              <div key={course.id} className="col-md-6 col-xl-4">
                <CourseCard
                  course={course}
                  enrolled={isEnrolled}
                  progress={isEnrolled ? enrollMap[course.id] : null}
                  showStatus={user?.role === 'ADMIN' || user?.role === 'INSTRUCTOR'}
                  onEnrolled={handleEnrolled}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
