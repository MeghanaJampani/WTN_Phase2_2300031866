import { formatDate } from '../utils/formatters';
import { IconAward, IconGraduation } from './Icons';

export function CertificateCard({ certificate, printable = false }) {
  return (
    <div className={`lms-certificate ${printable ? 'lms-printable-certificate' : ''}`}>
      <div className="lms-certificate-inner text-center">
        <div className="d-inline-flex align-items-center gap-2 text-primary fw-bold mb-3">
          <IconGraduation size={24} />
          <span className="text-uppercase" style={{ letterSpacing: '0.12em', fontSize: '0.85rem' }}>
            LearnSphere Academy
          </span>
        </div>

        <div className="text-uppercase text-muted small mb-2" style={{ letterSpacing: '0.18em' }}>
          Certificate of Completion
        </div>

        <p className="text-muted small mb-1">This proudly certifies that</p>
        <h2 className="display-6 fw-bold text-dark mb-2">{certificate.recipientName}</h2>
        <p className="text-muted small mb-1">has successfully completed the course</p>
        <h3 className="h4 fw-bold text-primary mb-3">{certificate.courseTitle}</h3>

        <div className="d-inline-flex align-items-center gap-2 badge text-bg-light border px-3 py-2 mb-4">
          <IconAward size={16} className="text-primary" />
          <span className="text-dark fw-semibold">{certificate.gradeLabel || 'Completed (100%)'}</span>
        </div>

        <div className="row align-items-center g-3 pt-4 border-top">
          <div className="col-sm-4 text-sm-start">
            <div className="fw-semibold text-dark">{certificate.instructorName}</div>
            <div className="text-muted" style={{ fontSize: '0.75rem' }}>Lead Instructor</div>
          </div>
          <div className="col-sm-4">
            <div className="lms-certificate-seal mx-auto">
              <IconAward size={30} />
            </div>
          </div>
          <div className="col-sm-4 text-sm-end">
            <div className="fw-semibold text-dark">{formatDate(certificate.issuedAt)}</div>
            <div className="text-muted" style={{ fontSize: '0.75rem' }}>
              ID: <code>{certificate.id}</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
