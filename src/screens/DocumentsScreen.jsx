import ScreenLayout from '../components/ScreenLayout';
import UploadZone from '../components/ui/UploadZone';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { DOCUMENT_TYPES } from '../data/constants';
import './DocumentsScreen.css';

export default function DocumentsScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { documents } = state.formData;

  const handleFileSelect = (docId, file) => {
    updateField('documents', docId, file);
  };

  const uploadedCount = Object.values(documents).filter(Boolean).length;
  const allUploaded = uploadedCount === DOCUMENT_TYPES.length;

  return (
    <ScreenLayout
      step={6}
      title="Documents"
      subtitle="Upload the required documents to complete your application."
      onClose={closeApplication}
    >
      <div className="documents">
        <div className="documents__status">
          <span className="documents__status-text">
            {uploadedCount} of {DOCUMENT_TYPES.length} documents uploaded
          </span>
          <div className="documents__status-bar">
            <div
              className="documents__status-fill"
              style={{ width: `${(uploadedCount / DOCUMENT_TYPES.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="documents__grid">
          {DOCUMENT_TYPES.map((doc) => (
            <UploadZone
              key={doc.id}
              id={doc.id}
              label={doc.label}
              accept={doc.accept}
              hint={doc.hint}
              file={documents[doc.id]}
              onFileSelect={(file) => handleFileSelect(doc.id, file)}
            />
          ))}
        </div>

        <div className="documents__action">
          <Button variant="primary" size="lg" onClick={nextStep}>
            {allUploaded ? 'Continue to Review' : 'Skip for Now'}
          </Button>
          {!allUploaded && (
            <p className="documents__hint">
              You can upload remaining documents before submitting
            </p>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
}