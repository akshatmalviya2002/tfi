import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import './ConfirmationScreen.css';

export default function ConfirmationScreen() {
  const { state, resetApplication } = useApp();
  const { referenceNumber } = state;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  const nextSteps = [
    'Application review by our team',
    'Phone interview invitation (if shortlisted)',
    'Assessment day participation',
    'Final decision notification',
  ];

  const timeline = [
    { event: 'Application Review', timeframe: '1–2 weeks' },
    { event: 'Phone Interview', timeframe: '2–3 weeks' },
    { event: 'Assessment Day', timeframe: '4–6 weeks' },
    { event: 'Final Decision', timeframe: '6–8 weeks' },
  ];

  return (
    <div className="confirmation">
      <div className="container">
        <div className={`confirmation__content ${loaded ? 'confirmation__content--visible' : ''}`}>
          <div className="confirmation__header">
            <div className="confirmation__check">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17L4 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className="confirmation__title">
              APPLICATION
              <br />
              RECEIVED.
            </h1>
          </div>

          <div className="confirmation__ref">
            <span className="confirmation__ref-label">Reference Number</span>
            <span className="confirmation__ref-value">{referenceNumber}</span>
          </div>

          <div className="confirmation__message">
            <p className="confirmation__text">
              Thank you for applying to the Teach For India Fellowship. 
              Your application has been successfully submitted and is now under review.
            </p>
          </div>

          <div className="confirmation__timeline">
            <p className="confirmation__timeline-title">What happens next</p>
            <div className="confirmation__timeline-list">
              {timeline.map((item, index) => (
                <div key={item.event} className="confirmation__timeline-item">
                  <span className="confirmation__timeline-num">0{index + 1}</span>
                  <div className="confirmation__timeline-details">
                    <span className="confirmation__timeline-event">{item.event}</span>
                    <span className="confirmation__timeline-time">{item.timeframe}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="confirmation__support">
            <p className="confirmation__support-text">
              Questions? Contact our admissions team at{' '}
              <a href="mailto:admissions@teachforindia.org" className="confirmation__link">
                admissions@teachforindia.org
              </a>
            </p>
          </div>

          <div className="confirmation__action">
            <Button variant="secondary" size="lg" onClick={resetApplication}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}