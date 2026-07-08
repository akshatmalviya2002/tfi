import ScreenLayout from '../components/ScreenLayout';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { STEPS, CITIES, SUBJECTS, DOCUMENT_TYPES } from '../data/constants';
import './ReviewScreen.css';

function ReviewSection({ title, children, onEdit }) {
  return (
    <div className="review__section">
      <div className="review__section-header">
        <h3 className="review__section-title">{title}</h3>
        {onEdit && (
          <button type="button" className="review__section-edit" onClick={onEdit}>
            Edit
          </button>
        )}
      </div>
      <div className="review__section-content">
        {children}
      </div>
    </div>
  );
}

function ReviewField({ label, value }) {
  if (!value) return null;
  return (
    <div className="review__field">
      <span className="review__field-label">{label}</span>
      <span className="review__field-value">{value}</span>
    </div>
  );
}

export default function ReviewScreen() {
  const { state, goToStep, submitApplication, closeApplication } = useApp();
  const { formData, isSubmitting } = state;

  const allDocsUploaded = Object.values(formData.documents).filter(Boolean).length === DOCUMENT_TYPES.length;

  const handleEdit = (step) => {
    goToStep(step);
  };

  return (
    <ScreenLayout
      step={7}
      title="Review Your Application"
      subtitle="Please review all your answers before submitting. You can edit any section."
      onClose={closeApplication}
    >
      <div className="review">
        {/* Eligibility */}
        <ReviewSection title="Eligibility" onEdit={() => handleEdit(0)}>
          <div className="review__status-list">
            <div className={`review__status-item ${formData.eligibility?.allConfirmed ? 'review__status-item--done' : ''}`}>
              <span className="review__status-icon">{formData.eligibility?.allConfirmed ? '✓' : '○'}</span>
              <span>All requirements confirmed</span>
            </div>
          </div>
        </ReviewSection>

        {/* About You */}
        <ReviewSection title="About You" onEdit={() => handleEdit(1)}>
          <div className="review__fields">
            <ReviewField label="Full Name" value={formData.fullName} />
            <ReviewField label="Email" value={formData.email} />
            <ReviewField label="Phone" value={formData.phone} />
            <ReviewField label="Date of Birth" value={formData.dateOfBirth} />
            <ReviewField label="Gender" value={formData.gender} />
            <ReviewField label="Current City" value={formData.currentCity} />
          </div>
        </ReviewSection>

        {/* Education */}
        <ReviewSection title="Education" onEdit={() => handleEdit(2)}>
          {formData.education.length === 0 ? (
            <p className="review__empty">No education entries</p>
          ) : (
            formData.education.map((entry, i) => (
              <div key={i} className="review__entry">
                <span className="review__entry-num">0{i + 1}</span>
                <div className="review__entry-details">
                  <span className="review__entry-title">{entry.degree} — {entry.institution}</span>
                  <span className="review__entry-meta">{entry.year} | {entry.level}</span>
                </div>
              </div>
            ))
          )}
        </ReviewSection>

        {/* Experience */}
        <ReviewSection title="Experience" onEdit={() => handleEdit(3)}>
          {formData.experiences.length === 0 ? (
            <p className="review__empty">No experience entries</p>
          ) : (
            formData.experiences.map((entry, i) => (
              <div key={i} className="review__entry">
                <span className="review__entry-num">0{i + 1}</span>
                <div className="review__entry-details">
                  <span className="review__entry-title">{entry.role} at {entry.organization}</span>
                  <span className="review__entry-meta">{entry.startDate} — {entry.endDate} | {entry.type}</span>
                </div>
              </div>
            ))
          )}
        </ReviewSection>

        {/* Motivation */}
        <ReviewSection title="Motivation" onEdit={() => handleEdit(4)}>
          {formData.motivation ? (
            <p className="review__text">{formData.motivation}</p>
          ) : (
            <p className="review__empty">Not provided</p>
          )}
        </ReviewSection>

        {/* Preferences */}
        <ReviewSection title="Preferences" onEdit={() => handleEdit(5)}>
          <div className="review__fields">
            <ReviewField label="Preferred Cities" value={formData.preferredCities?.join(', ')} />
            <ReviewField label="Preferred Subjects" value={formData.preferredSubjects?.join(', ')} />
            <ReviewField label="Available From" value={formData.availableFrom} />
          </div>
        </ReviewSection>

        {/* Documents */}
        <ReviewSection title="Documents" onEdit={() => handleEdit(6)}>
          <div className="review__status-list">
            {DOCUMENT_TYPES.map((doc) => (
              <div key={doc.id} className={`review__status-item ${formData.documents[doc.id] ? 'review__status-item--done' : ''}`}>
                <span className="review__status-icon">{formData.documents[doc.id] ? '✓' : '○'}</span>
                <span>{doc.label}</span>
              </div>
            ))}
          </div>
        </ReviewSection>

        {/* Submit */}
        <div className="review__submit">
          <div className="review__submit-info">
            <p className="review__submit-text">
              By submitting this application, you confirm that all information provided is accurate and complete.
            </p>
          </div>
          <Button
            variant="primary"
            size="xl"
            fullWidth
            onClick={submitApplication}
            loading={isSubmitting}
          >
            Submit Application
          </Button>
        </div>
      </div>
    </ScreenLayout>
  );
}