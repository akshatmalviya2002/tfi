import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { PROGRAM_INFO } from '../data/constants';
import './FellowshipPage.css';

export default function FellowshipPage({ onApply }) {
  const { goToHome } = useApp();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className={`fellowship-page ${loaded ? 'fellowship-page--loaded' : ''}`}>
      {/* Navigation Bar */}
      <header className="fellowship-page__header">
        <div className="container">
          <nav className="fellowship-page__nav">
            <a href="#" className="fellowship-page__logo" onClick={(e) => { e.preventDefault(); goToHome(); }}>
              <span className="fellowship-page__logo-text">Teach For India</span>
            </a>
            <div className="fellowship-page__nav-links">
              <a href="#" className="fellowship-page__nav-link" onClick={(e) => { e.preventDefault(); goToHome(); }}>Home</a>
              <a href="#" className="fellowship-page__nav-link">About Us</a>
              <a href="#" className="fellowship-page__nav-link">The Fellowship</a>
              <a href="#" className="fellowship-page__nav-link">Programs</a>
              <a href="#" className="fellowship-page__nav-link">Get Involved</a>
              <a href="#" className="fellowship-page__nav-link">Impact</a>
              <Button variant="ghost" size="sm">Donate</Button>
              <Button variant="primary" size="sm" onClick={onApply}>Register Now</Button>
            </div>
            <button className="fellowship-page__mobile-menu" aria-label="Menu">
              <span /><span /><span />
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="fellowship-page__hero">
        <div className="container">
          <div className="fellowship-page__hero-content">
            <p className="fellowship-page__hero-tag">Fellowship 2026</p>
            <h1 className="fellowship-page__hero-title">
              BECOME A
              <br />
              TEACH FOR
              <br />
              INDIA FELLOW.
            </h1>
            <p className="fellowship-page__hero-subtitle">
              Join a movement of leaders working to expand educational opportunity for children in India.
            </p>
            <div className="fellowship-page__hero-cta">
              <Button variant="primary" size="xl" onClick={onApply}>
                Apply for the Fellowship
              </Button>
              <p className="fellowship-page__cta-hint">
                Application takes {PROGRAM_INFO.completionTime} &bull; Save and resume anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="fellowship-page__quick-info">
        <div className="container">
          <div className="fellowship-page__quick-grid">
            <div className="fellowship-page__quick-item">
              <span className="fellowship-page__quick-label">Duration</span>
              <span className="fellowship-page__quick-value">{PROGRAM_INFO.duration}</span>
            </div>
            <div className="fellowship-page__quick-item">
              <span className="fellowship-page__quick-label">Compensation</span>
              <span className="fellowship-page__quick-value">{PROGRAM_INFO.salary}</span>
            </div>
            <div className="fellowship-page__quick-item">
              <span className="fellowship-page__quick-label">Commitment</span>
              <span className="fellowship-page__quick-value">{PROGRAM_INFO.commitment}</span>
            </div>
            <div className="fellowship-page__quick-item">
              <span className="fellowship-page__quick-label">Start Date</span>
              <span className="fellowship-page__quick-value">{PROGRAM_INFO.startDate}</span>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="fellowship-page__expect">
        <div className="container">
          <p className="fellowship-page__section-label">What to Expect</p>
          <div className="fellowship-page__expect-grid">
            <div className="fellowship-page__expect-card">
              <span className="fellowship-page__expect-num">01</span>
              <h3 className="fellowship-page__expect-title">Intensive Training</h3>
              <p className="fellowship-page__expect-text">
                Five-week residential Institute before placement, covering teaching methodology,
                classroom management, and leadership development.
              </p>
            </div>
            <div className="fellowship-page__expect-card">
              <span className="fellowship-page__expect-num">02</span>
              <h3 className="fellowship-page__expect-title">Classroom Placement</h3>
              <p className="fellowship-page__expect-text">
                Teach in an under-resourced school in one of 10 cities across India, reaching
                students who need excellent educators the most.
              </p>
            </div>
            <div className="fellowship-page__expect-card">
              <span className="fellowship-page__expect-num">03</span>
              <h3 className="fellowship-page__expect-title">Coaching & Support</h3>
              <p className="fellowship-page__expect-text">
                Ongoing coaching from Program Managers, peer learning communities, and
                professional development throughout the two years.
              </p>
            </div>
            <div className="fellowship-page__expect-card">
              <span className="fellowship-page__expect-num">04</span>
              <h3 className="fellowship-page__expect-title">Lifelong Network</h3>
              <p className="fellowship-page__expect-text">
                Join 4,500+ alumni working across education, social enterprise, government,
                and business to drive systemic change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selection Process */}
      <section className="fellowship-page__process">
        <div className="container">
          <p className="fellowship-page__section-label">Selection Process</p>
          <div className="fellowship-page__process-steps">
            <div className="fellowship-page__process-step">
              <span className="fellowship-page__process-num">01</span>
              <div className="fellowship-page__process-content">
                <h3 className="fellowship-page__process-title">Online Application</h3>
                <p className="fellowship-page__process-text">Submit your details, background, and motivation</p>
              </div>
            </div>
            <div className="fellowship-page__process-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
            <div className="fellowship-page__process-step">
              <span className="fellowship-page__process-num">02</span>
              <div className="fellowship-page__process-content">
                <h3 className="fellowship-page__process-title">Phone Interview</h3>
                <p className="fellowship-page__process-text">Conversation about your motivation and fit</p>
              </div>
            </div>
            <div className="fellowship-page__process-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
            <div className="fellowship-page__process-step">
              <span className="fellowship-page__process-num">03</span>
              <div className="fellowship-page__process-content">
                <h3 className="fellowship-page__process-title">Assessment Day</h3>
                <p className="fellowship-page__process-text">Teaching demo, group discussion, and interviews</p>
              </div>
            </div>
            <div className="fellowship-page__process-arrow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
            <div className="fellowship-page__process-step">
              <span className="fellowship-page__process-num">04</span>
              <div className="fellowship-page__process-content">
                <h3 className="fellowship-page__process-title">Final Selection</h3>
                <p className="fellowship-page__process-text">Offer of Fellowship placement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fellowship-page__cta-section">
        <div className="container">
          <div className="fellowship-page__cta-content">
            <h2 className="fellowship-page__cta-title">
              READY TO
              <br />
              MAKE AN IMPACT?
            </h2>
            <p className="fellowship-page__cta-text">
              Take the first step toward becoming a Teach For India Fellow.
            </p>
            <Button variant="primary" size="xl" onClick={onApply}>
              Begin Your Application
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="fellowship-page__footer">
        <div className="container">
          <div className="fellowship-page__footer-content">
            <p className="fellowship-page__footer-text">
              Teach For India is part of the Teach For All network.
            </p>
            <p className="fellowship-page__footer-copy">&copy; 2026 Teach For India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}