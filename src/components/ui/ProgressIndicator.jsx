import { STEPS } from '../../data/constants';
import './ProgressIndicator.css';

export default function ProgressIndicator({ currentStep, onClose }) {
  const totalSteps = STEPS.length - 1; // Exclude confirmation

  return (
    <nav className="progress" aria-label="Application progress">
      <div className="progress__header">
        <div className="progress__steps">
        {STEPS.slice(0, totalSteps).map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <div
              key={step.id}
              className={`
                progress__step
                ${isCompleted ? 'progress__step--completed' : ''}
                ${isCurrent ? 'progress__step--current' : ''}
                ${isFuture ? 'progress__step--future' : ''}
              `}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="progress__number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="progress__label">{step.label}</span>
            </div>
          );
        })}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="progress__close"
            aria-label="Close application and return to fellowship page"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        )}
      </div>
      <div className="progress__bar">
        <div
          className="progress__bar-fill"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </nav>
  );
}