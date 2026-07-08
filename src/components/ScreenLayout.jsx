import { useEffect, useState } from 'react';
import ProgressIndicator from './ui/ProgressIndicator';
import Button from './ui/Button';
import { useApp } from '../context/AppContext';
import { STEPS } from '../data/constants';
import './ScreenLayout.css';

export default function ScreenLayout({ children, step, title, subtitle, onClose }) {
  const { state, nextStep, prevStep } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, [step]);

  const isFirstStep = step === 0;
  const isLastStep = step === STEPS.length - 2; // Before confirmation
  const isConfirmation = step === STEPS.length - 1;

  return (
    <div className="screen-layout">
      <ProgressIndicator currentStep={step} onClose={onClose} />

      <main className="screen-layout__main">
        <div className="container">
          <div className="screen-layout__grid">
            {/* Sidebar with improved hierarchy */}
            <aside className="screen-layout__sidebar">
              <div className="screen-layout__step-header">
                <div className="screen-layout__step-info">
                  <span className="screen-layout__step-label">
                    {STEPS[step]?.section}
                  </span>
                  <span className="screen-layout__step-number">
                    STEP {String(step + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {!isFirstStep && !isConfirmation && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={prevStep}
                  className="screen-layout__back"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="10 4 6 8 10 12" />
                  </svg>
                  Back
                </Button>
              )}
            </aside>

            {/* Content */}
            <div className={`screen-layout__content ${visible ? 'screen-layout__content--visible' : ''}`}>
              {title && (
                <div className="screen-layout__header">
                  {title && <h2 className="screen-layout__title">{title}</h2>}
                  {subtitle && <p className="screen-layout__subtitle">{subtitle}</p>}
                </div>
              )}
              <div className="screen-layout__body">
                {children}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}