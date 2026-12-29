import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconCheckCircle,
  IconDownload,
  IconFileText,
  IconPlay,
  IconPlus,
  LoadingSpinner,
  ModalDialog,
  ProgressBar,
} from '../components';
import { courseService, enrollmentService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { validateMaterialForm } from '../utils/validators';

export function LearningMaterialsPage() {
  const { courseId } = useParams();
  const { user } = useAuth();
  const toast = useToast();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);

  // Add material modal (Instructor/Admin)
  const [showAdd, setShowAdd] = useState(false);
  const [matForm, setMatForm] = useState({
    module: 'Module 2: Practice',
    title: '',
    type: 'VIDEO',
    duration: '15 min',
    content: '',
    resourceName: '',
  });
  const [matErrors, setMatErrors] = useState({});

  const loadData = async () => {
    setLoading(true);
    try {
      const [c, enrolls] = await Promise.all([
        courseService.getCourseById(courseId),
        enrollmentService.getEnrollmentsByUser(user.id),
      ]);
      setCourse(c);
      const match = enrolls.find((e) => Number(e.courseId) === Number(courseId));
      setEnrollment(match || null);
      if (c.materials?.length && !selectedId) {
        setSelectedId(c.materials[0].id);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, user.id]);

  if (loading) {
    return (
      <div className="container py-5">
        <LoadingSpinner label="Loading learning materials..." />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Course not found.</div>
        <Link to="/courses" className="btn btn-lms-outline">Back to Catalog</Link>
      </div>
    );
  }

  const materials = course.materials || [];
  const activeIdx = Math.max(0, materials.findIndex((m) => m.id === selectedId));
  const activeMaterial = materials[activeIdx] || materials[0];
  const completedIds = enrollment?.completedMaterialIds || [];
  const isCompleted = activeMaterial && completedIds.includes(activeMaterial.id);
  const canEdit = user.role === 'INSTRUCTOR' || user.role === 'ADMIN';

  const handleToggleComplete = async () => {
    if (!activeMaterial) return;
    if (!enrollment) {
      toast.warning('Enroll in this course to save your lesson progress.');
      return;
    }
    setToggling(true);
    try {
      const updated = await enrollmentService.toggleMaterialComplete({
        user,
        courseId: course.id,
        materialId: activeMaterial.id,
      });
      setEnrollment(updated);
      if (updated.progress === 100) {
        toast.success('Course completed! Your verified certificate is now available.');
      } else {
        toast.success(
          updated.completedMaterialIds.includes(activeMaterial.id)
            ? 'Lesson marked complete!'
            : 'Lesson marked incomplete.'
        );
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setToggling(false);
    }
  };

  const handleAddMaterial = async (e) => {
    e.preventDefault();
    const errs = validateMaterialForm(matForm);
    if (Object.keys(errs).length > 0) {
      setMatErrors(errs);
      return;
    }
    try {
      const created = await courseService.addMaterial(course.id, matForm, user.name);
      setShowAdd(false);
      setMatForm({
        module: 'Module 2: Practice',
        title: '',
        type: 'VIDEO',
        duration: '15 min',
        content: '',
        resourceName: '',
      });
      setMatErrors({});
      toast.success('Learning material added!');
      await loadData();
      setSelectedId(created.id);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container-fluid px-3 px-lg-4 py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <Link
            to={`/courses/${course.id}`}
            className="d-inline-flex align-items-center gap-1 text-muted text-decoration-none small mb-1"
          >
            <IconArrowLeft size={14} />
            <span>Back to Course Overview</span>
          </Link>
          <h1 className="h4 fw-bold text-dark mb-0">{course.title}</h1>
        </div>
        <div className="d-flex align-items-center gap-2">
          {enrollment?.progress === 100 && (
            <Link to="/certificates" className="btn btn-sm btn-success d-inline-flex align-items-center gap-1">
              <IconAward size={15} />
              <span>View Certificate</span>
            </Link>
          )}
          {canEdit && (
            <button
              type="button"
              onClick={() => setShowAdd(true)}
              className="btn btn-sm btn-lms-primary d-inline-flex align-items-center gap-1"
            >
              <IconPlus size={15} />
              <span>Add Material</span>
            </button>
          )}
        </div>
      </div>

      {!enrollment && !canEdit && (
        <div className="alert alert-info d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span className="small">
            This course is <strong>FREE</strong>. Enroll now to track progress and unlock your free certificate.
          </span>
          <button
            type="button"
            className="btn btn-sm btn-lms-primary rounded-pill px-3"
            onClick={async () => {
              try {
                const enrolled = await enrollmentService.enrollInCourse({
                  user,
                  courseId: course.id,
                });
                setEnrollment(enrolled);
                toast.success('Successfully Enrolled!');
              } catch (err) {
                toast.error(err.message);
              }
            }}
          >
            Enroll Now
          </button>
        </div>
      )}

      <div className="row g-4">
        {/* Main Content Viewer */}
        <div className="col-lg-8">
          {activeMaterial ? (
            <div className="lms-card p-3 p-md-4">
              {activeMaterial.type === 'VIDEO' ? (
                <div className="lms-video-stage mb-4 p-4 text-center">
                  <div
                    className="rounded-circle bg-white bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: 68, height: 68 }}
                  >
                    <IconPlay size={30} />
                  </div>
                  <div className="fw-semibold fs-5 mb-1">{activeMaterial.title}</div>
                  <div className="small text-white-50">
                    Mock Video Player • {activeMaterial.duration} • Connect CDN or S3 URL in Spring Boot
                  </div>
                </div>
              ) : (
                <div className="bg-light border rounded-3 p-4 mb-4 d-flex align-items-center gap-3">
                  <div className="lms-stat-icon bg-white border text-primary">
                    <IconFileText size={22} />
                  </div>
                  <div>
                    <div className="small text-muted text-uppercase fw-semibold">
                      {activeMaterial.type} • {activeMaterial.duration}
                    </div>
                    <div className="fw-bold text-dark fs-5">{activeMaterial.title}</div>
                  </div>
                </div>
              )}

              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                  <div className="small text-muted">{activeMaterial.module}</div>
                  <h2 className="h5 fw-bold text-dark mb-0">{activeMaterial.title}</h2>
                </div>
                {enrollment && (
                  <button
                    type="button"
                    disabled={toggling}
                    onClick={handleToggleComplete}
                    className={`btn btn-sm d-inline-flex align-items-center gap-2 ${
                      isCompleted ? 'btn-success' : 'btn-lms-primary'
                    }`}
                  >
                    <IconCheckCircle size={16} />
                    <span>{isCompleted ? 'Completed' : 'Mark as Complete'}</span>
                  </button>
                )}
              </div>

              <p className="text-dark mb-4" style={{ lineHeight: 1.75 }}>
                {activeMaterial.content}
              </p>

              {activeMaterial.resourceName && (
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 bg-light rounded-3 border mb-4">
                  <div className="d-flex align-items-center gap-2 small">
                    <IconFileText size={17} className="text-primary" />
                    <span className="fw-medium text-dark">{activeMaterial.resourceName}</span>
                    <span className="text-muted">(Demo attachment)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toast.info(`Simulated download: ${activeMaterial.resourceName}`)}
                    className="btn btn-sm btn-lms-outline d-inline-flex align-items-center gap-1"
                  >
                    <IconDownload size={14} />
                    <span>Download</span>
                  </button>
                </div>
              )}

              <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={() => setSelectedId(materials[activeIdx - 1].id)}
                  className="btn btn-sm btn-lms-outline d-inline-flex align-items-center gap-1"
                >
                  <IconArrowLeft size={15} />
                  <span>Previous Lesson</span>
                </button>
                <span className="small text-muted tabular-nums">
                  Lesson {activeIdx + 1} of {materials.length}
                </span>
                <button
                  type="button"
                  disabled={activeIdx >= materials.length - 1}
                  onClick={() => setSelectedId(materials[activeIdx + 1].id)}
                  className="btn btn-sm btn-lms-primary d-inline-flex align-items-center gap-1"
                >
                  <span>Next Lesson</span>
                  <IconArrowRight size={15} />
                </button>
              </div>
            </div>
          ) : (
            <div className="lms-card p-5 text-center text-muted">
              No learning materials have been added to this course yet.
            </div>
          )}
        </div>

        {/* Lesson Sidebar */}
        <div className="col-lg-4">
          <div className="lms-card p-3 p-md-4">
            <div className="mb-3 pb-3 border-bottom">
              <div className="fw-bold text-dark mb-2">Course Content</div>
              {enrollment ? (
                <ProgressBar
                  value={enrollment.progress}
                  label={`${completedIds.length} of ${materials.length} completed`}
                />
              ) : (
                <div className="small text-muted">{materials.length} lessons available</div>
              )}
            </div>

            <div className="d-flex flex-column gap-1">
              {materials.map((mat, idx) => {
                const done = completedIds.includes(mat.id);
                const active = activeMaterial?.id === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setSelectedId(mat.id)}
                    className={`lms-lesson-item ${active ? 'active' : ''}`}
                  >
                    <span className={`mt-1 ${done ? 'text-success' : 'text-muted'}`}>
                      {done ? (
                        <IconCheckCircle size={17} />
                      ) : mat.type === 'VIDEO' ? (
                        <IconPlay size={16} />
                      ) : (
                        <IconFileText size={16} />
                      )}
                    </span>
                    <div className="flex-grow-1 min-w-0">
                      <div className="small fw-semibold text-dark text-truncate">
                        {idx + 1}. {mat.title}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.73rem' }}>
                        {mat.type} • {mat.duration}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-top d-flex flex-column gap-2">
              <Link to="/assignments" className="btn btn-sm btn-lms-outline w-100">
                Go to Course Assignments
              </Link>
              <Link to="/quizzes" className="btn btn-sm btn-lms-outline w-100">
                Take Related Quiz
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Add Material Modal */}
      <ModalDialog
        open={showAdd}
        title="Add Learning Material"
        subtitle={`Course: ${course.title}`}
        onClose={() => setShowAdd(false)}
      >
        <form onSubmit={handleAddMaterial} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-medium">Module Name</label>
              <input
                type="text"
                className="form-control"
                value={matForm.module}
                onChange={(e) => setMatForm((p) => ({ ...p, module: e.target.value }))}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-medium">Type</label>
              <select
                className="form-select"
                value={matForm.type}
                onChange={(e) => setMatForm((p) => ({ ...p, type: e.target.value }))}
              >
                <option value="VIDEO">Video</option>
                <option value="READING">Reading</option>
                <option value="SLIDES">Slides</option>
                <option value="PDF">PDF</option>
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-medium">Duration</label>
              <input
                type="text"
                className={`form-control ${matErrors.duration ? 'is-invalid' : ''}`}
                value={matForm.duration}
                onChange={(e) => setMatForm((p) => ({ ...p, duration: e.target.value }))}
              />
              {matErrors.duration && <div className="invalid-feedback">{matErrors.duration}</div>}
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Lesson Title</label>
              <input
                type="text"
                className={`form-control ${matErrors.title ? 'is-invalid' : ''}`}
                placeholder="e.g. Securing APIs with JWT"
                value={matForm.title}
                onChange={(e) => setMatForm((p) => ({ ...p, title: e.target.value }))}
              />
              {matErrors.title && <div className="invalid-feedback">{matErrors.title}</div>}
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Lesson Notes / Content</label>
              <textarea
                rows={4}
                className={`form-control ${matErrors.content ? 'is-invalid' : ''}`}
                placeholder="Describe key concepts covered in this lesson..."
                value={matForm.content}
                onChange={(e) => setMatForm((p) => ({ ...p, content: e.target.value }))}
              />
              {matErrors.content && <div className="invalid-feedback">{matErrors.content}</div>}
            </div>
            <div className="col-12">
              <label className="form-label small fw-medium">Attachment Filename (Optional)</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. jwt-guide.pdf"
                value={matForm.resourceName}
                onChange={(e) => setMatForm((p) => ({ ...p, resourceName: e.target.value }))}
              />
            </div>
          </div>
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-lms-outline" onClick={() => setShowAdd(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-lms-primary">
              Add Lesson
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
