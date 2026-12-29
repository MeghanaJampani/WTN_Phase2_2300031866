import { useEffect, useState } from 'react';
import {
  CertificateCard,
  EmptyState,
  IconAward,
  IconCheckCircle,
  IconPrinter,
  IconSearch,
  LoadingSpinner,
  ModalDialog,
  SidebarLayout,
} from '../components';
import { certificateService, enrollmentService } from '../services';
import { useAuth } from '../context/useAuth';
import { useToast } from '../context/useToast';
import { formatDate } from '../utils/formatters';

export function CertificatesPage() {
  const { user } = useAuth();
  const toast = useToast();

  const [certificates, setCertificates] = useState([]);
  const [eligible, setEligible] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewCert, setPreviewCert] = useState(null);

  const [verifyId, setVerifyId] = useState('');
  const [verifiedResult, setVerifiedResult] = useState(null);
  const [verifyError, setVerifyError] = useState('');

  const isStaff = user.role === 'ADMIN' || user.role === 'INSTRUCTOR';

  const loadData = async () => {
    setLoading(true);
    try {
      const [certs, enrolls] = await Promise.all([
        isStaff
          ? certificateService.getAllCertificates()
          : certificateService.getCertificatesByUser(user.id),
        enrollmentService.getEnrollmentsByUser(user.id),
      ]);
      setCertificates(certs);
      const claimable = enrolls.filter(
        (e) =>
          e.progress === 100 &&
          !certs.some((c) => Number(c.courseId) === Number(e.courseId) && c.userId === user.id)
      );
      setEligible(claimable);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  const handleClaim = async (courseId) => {
    try {
      const issued = await certificateService.issueCertificate({ user, courseId });
      toast.success('Certificate issued!');
      setPreviewCert(issued);
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setVerifyError('');
    setVerifiedResult(null);
    if (!verifyId.trim()) {
      setVerifyError('Please enter a certificate ID.');
      return;
    }
    try {
      const cert = await certificateService.verifyCertificate(verifyId);
      setVerifiedResult(cert);
    } catch (err) {
      setVerifyError(err.message);
    }
  };

  return (
    <SidebarLayout>
      <div className="mb-4 no-print">
        <h1 className="h3 fw-bold text-dark mb-1">Certificates</h1>
        <p className="text-muted small mb-0">
          {isStaff
            ? 'View and verify FREE certificates issued across LearnSphere.'
            : 'Download, print, and verify your FREE certificates earned from completed courses.'}
        </p>
      </div>

      {/* Verification Lookup */}
      <div className="lms-card p-4 mb-4 no-print">
        <h2 className="h6 fw-bold text-dark mb-2">Verify a Certificate</h2>
        <form onSubmit={handleVerify} className="row g-2 align-items-center">
          <div className="col-md-8 col-lg-6">
            <div className="position-relative">
              <span className="position-absolute top-50 translate-middle-y text-muted" style={{ left: 12 }}>
                <IconSearch size={15} />
              </span>
              <input
                type="text"
                className="form-control ps-5"
                placeholder="Enter ID (e.g. LS-2026-REACT-9042)"
                value={verifyId}
                onChange={(e) => setVerifyId(e.target.value)}
              />
            </div>
          </div>
          <div className="col-auto">
            <button type="submit" className="btn btn-lms-primary px-4">
              Verify ID
            </button>
          </div>
        </form>
        {verifyError && <div className="small text-danger mt-2">{verifyError}</div>}
        {verifiedResult && (
          <div className="alert alert-success mt-3 mb-0 py-2 px-3 small d-flex align-items-center gap-2">
            <IconCheckCircle size={17} />
            <span>
              <strong>Verified!</strong> Issued to <strong>{verifiedResult.recipientName}</strong> for{' '}
              <strong>{verifiedResult.courseTitle}</strong> on {formatDate(verifiedResult.issuedAt)}.
            </span>
          </div>
        )}
      </div>

      {eligible.length > 0 && (
        <div className="alert alert-success d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 no-print">
          <div className="small">
            <strong>Congratulations!</strong> You have {eligible.length} completed course
            {eligible.length > 1 ? 's' : ''} ready for certificate issuance.
          </div>
          <button
            type="button"
            onClick={() => handleClaim(eligible[0].courseId)}
            className="btn btn-sm btn-success"
          >
            Claim Certificate
          </button>
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading certificates..." />
      ) : certificates.length === 0 ? (
        <EmptyState
          title="No certificates yet"
          description="Complete 100% of a course’s learning materials to automatically unlock your verified certificate."
          actionLabel="View My Progress"
          actionTo="/progress"
          icon={IconAward}
        />
      ) : (
        <div className="row g-4 no-print">
          {certificates.map((cert) => (
            <div key={cert.id} className="col-lg-6">
              <div className="lms-card p-4 h-100 d-flex flex-column">
                <div className="d-flex align-items-start gap-3 mb-3">
                  <div className="lms-stat-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
                    <IconAward size={22} />
                  </div>
                  <div>
                    <div className="small text-muted">ID: <code>{cert.id}</code></div>
                    <h3 className="h6 fw-bold text-dark mb-1">{cert.courseTitle}</h3>
                    <div className="small text-muted">
                      Awarded to <strong>{cert.recipientName}</strong> • {formatDate(cert.issuedAt)}
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-2 mt-auto pt-3 border-top">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="btn btn-sm btn-lms-primary px-3"
                  >
                    View & Print Certificate
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(cert.id);
                      toast.info(`Copied certificate ID: ${cert.id}`);
                    }}
                    className="btn btn-sm btn-lms-outline"
                  >
                    Copy ID
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ModalDialog
        open={Boolean(previewCert)}
        title="Verified Certificate"
        subtitle={previewCert ? `Certificate ID: ${previewCert.id}` : ''}
        onClose={() => setPreviewCert(null)}
        maxWidth={820}
        footer={
          <>
            <button type="button" className="btn btn-lms-outline" onClick={() => setPreviewCert(null)}>
              Close
            </button>
            <button
              type="button"
              className="btn btn-lms-primary d-inline-flex align-items-center gap-2"
              onClick={() => window.print()}
            >
              <IconPrinter size={16} />
              <span>Print / Save PDF</span>
            </button>
          </>
        }
      >
        {previewCert && <CertificateCard certificate={previewCert} printable />}
      </ModalDialog>
    </SidebarLayout>
  );
}
