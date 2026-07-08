import ScreenLayout from '../components/ScreenLayout';
import Checkbox from '../components/ui/Checkbox';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { ELIGIBILITY_REQUIREMENTS } from '../data/constants';
import './EligibilityScreen.css';

export default function EligibilityScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { eligibility } = state.formData;

  const allConfirmed = eligibility?.allConfirmed || false;

  return (
    <ScreenLayout
      step={0}
      title="Eligibility Requirements"
      subtitle="Before you begin, please confirm that you meet the requirements below."
      onClose={closeApplication}
    >
      <div className="eligibility">
        <div className="eligibility__requirements">
          <p className="eligibility__requirements-label">Eligibility Requirements</p>
          <ul className="eligibility__list">
            {ELIGIBILITY_REQUIREMENTS.map((req, index) => (
              <li key={index} className="eligibility__item">{req}</li>
            ))}
          </ul>
        </div>

        <div className="eligibility__confirm">
          <Checkbox
            label="I confirm that I satisfy all eligibility requirements."
            checked={allConfirmed}
            onChange={(val) => updateField('eligibility', 'allConfirmed', val)}
            id="eligibility-all-confirm"
          />
        </div>

        {/* Editorial Selection Process */}
        <div className="eligibility__process">
          <p className="eligibility__process-label">Selection Process</p>
          <div className="eligibility__process-list">
            <div className="eligibility__process-step">
              <span className="eligibility__process-num">01</span>
              <div className="eligibility__process-content">
                <span className="eligibility__process-title">Application</span>
              </div>
              <span className="eligibility__process-arrow">&darr;</span>
            </div>
            <div className="eligibility__process-step">
              <span className="eligibility__process-num">02</span>
              <div className="eligibility__process-content">
                <span className="eligibility__process-title">Phone Interview</span>
              </div>
              <span className="eligibility__process-arrow">&darr;</span>
            </div>
            <div className="eligibility__process-step">
              <span className="eligibility__process-num">03</span>
              <div className="eligibility__process-content">
                <span className="eligibility__process-title">Assessment Day</span>
              </div>
              <span className="eligibility__process-arrow">&darr;</span>
            </div>
            <div className="eligibility__process-step">
              <span className="eligibility__process-num">04</span>
              <div className="eligibility__process-content">
                <span className="eligibility__process-title">Final Selection</span>
              </div>
            </div>
          </div>
        </div>

        <div className="eligibility__action">
          <Button
            variant="primary"
            size="lg"
            onClick={nextStep}
            disabled={!allConfirmed}
          >
            Continue
          </Button>
          {!allConfirmed && (
            <p className="eligibility__hint">
              Please confirm eligibility to continue
            </p>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
}