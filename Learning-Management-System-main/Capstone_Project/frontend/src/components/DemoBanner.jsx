import { USE_MOCK_DATA, API_BASE_URL } from '../services';

export function DemoBanner() {
  if (!USE_MOCK_DATA) return null;

  return (
    <div className="lms-demo-banner py-1 px-3 no-print">
      <div className="container-fluid d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2">
          <span className="lms-demo-dot" />
          <span>
            <strong className="text-white">Mock Data Mode</strong> — Running standalone with local
            demo data. Changes persist in your browser.
          </span>
        </div>
        <span className="text-secondary small">
          Spring Boot API target: <code className="text-info">{API_BASE_URL}</code>
        </span>
      </div>
    </div>
  );
}
